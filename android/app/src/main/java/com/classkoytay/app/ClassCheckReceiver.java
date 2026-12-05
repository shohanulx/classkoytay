package com.classkoytay.app;

import android.annotation.SuppressLint;
import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.location.Location;
import android.os.Build;
import com.google.android.gms.location.CurrentLocationRequest;
import com.google.android.gms.location.LocationServices;
import com.google.android.gms.location.Priority;
import org.json.JSONArray;

/**
 * Class-time location checks. Geofence transitions alone are unreliable indoors (late or missing ENTER events,
 * GPS jitter → false EXIT). So during every class Android wakes this receiver a few times, takes one fresh
 * high-accuracy fix and stores it. The app turns those fixes into present/absent.
 */
public class ClassCheckReceiver extends BroadcastReceiver {
    static final String ACTION = "com.classkoytay.app.CLASS_CHECK";

    @SuppressLint("MissingPermission")
    @Override
    public void onReceive(Context context, Intent intent) {
        Context c = context.getApplicationContext();
        scheduleNext(c); // always keep the chain going, even if this fix fails
        if (!GeofenceStore.hasPermissions(c)) { GeofenceStore.addEvent(c, "_system", "check-noperm"); return; }
        final PendingResult pr = goAsync();
        try {
            CurrentLocationRequest req = new CurrentLocationRequest.Builder()
                    .setPriority(Priority.PRIORITY_HIGH_ACCURACY)
                    .setMaxUpdateAgeMillis(90_000)
                    .setDurationMillis(25_000)
                    .build();
            LocationServices.getFusedLocationProviderClient(c).getCurrentLocation(req, null)
                    .addOnSuccessListener((Location l) -> {
                        if (l != null) GeofenceStore.addFix(c, l.getLatitude(), l.getLongitude(), l.getAccuracy());
                        else GeofenceStore.addEvent(c, "_system", "check-nofix");
                    })
                    .addOnFailureListener(e -> GeofenceStore.addEvent(c, "_system", "check-error"))
                    .addOnCompleteListener(t -> pr.finish());
        } catch (Exception e) {
            GeofenceStore.addEvent(c, "_system", "check-error");
            pr.finish();
        }
    }

    static PendingIntent pending(Context c) {
        Intent i = new Intent(c, ClassCheckReceiver.class).setAction(ACTION);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
        return PendingIntent.getBroadcast(c, 11, i, flags);
    }

    /** Arms an alarm for the next stored check time that is still in the future. */
    static void scheduleNext(Context c) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        PendingIntent pi = pending(c);
        am.cancel(pi);
        if (!GeofenceStore.prefs(c).getBoolean("active", false)) return;
        long now = System.currentTimeMillis(), next = Long.MAX_VALUE;
        try {
            JSONArray arr = new JSONArray(GeofenceStore.prefs(c).getString("checks", "[]"));
            for (int i = 0; i < arr.length(); i++) { long t = arr.getLong(i); if (t > now + 5_000 && t < next) next = t; }
        } catch (Exception ignored) { }
        if (next == Long.MAX_VALUE) return;
        boolean exact = Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms();
        try {
            if (exact) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, next, pi);
            else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, next, pi);
        } catch (SecurityException e) {
            am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, next, pi);
        }
    }
}
