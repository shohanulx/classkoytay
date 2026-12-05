/* Lab data-table templates for RUET EEE sessional courses.
   Each experiment: n (name), cols [[key, label, unit, formula?]], x/y (graph columns), rows (default row count).
   Formulas use the column keys; functions: sqrt, ln, log10, abs, sin, cos, tan (degrees), asin, acos, atan (→ degrees), exp, pow, pi.
   A column without a formula is typed in; with a formula it is calculated for every row. */
(function () {
  const C = (k, l, u, f) => (f ? [k, l, u, f] : [k, l, u]);
  const pctErr = (m, t) => C('err', 'Error', '%', `abs(${m}-${t})/${t}*100`);
  const truth = (n, ins, outs) => ({ n, kind: 'truth', cols: [...ins.map((k) => C(k, k, '')), ...outs.map((k) => C(k, k, ''))], rows: 2 ** ins.length });

  const L = {
    'EEE 1102': [
      { n: "Verification of Ohm's law", cols: [C('V', 'Voltage', 'V'), C('I', 'Current', 'mA'), C('R', 'Resistance', 'Ω', 'V/(I/1000)')], x: 'V', y: 'I', rows: 8 },
      { n: "Verification of Kirchhoff's voltage law (KVL)", cols: [C('Vs', 'Supply', 'V'), C('V1', 'V₁', 'V'), C('V2', 'V₂', 'V'), C('V3', 'V₃', 'V'), C('Vsum', 'V₁+V₂+V₃', 'V', 'V1+V2+V3'), pctErr('Vsum', 'Vs')], rows: 5 },
      { n: "Verification of Kirchhoff's current law (KCL)", cols: [C('It', 'Total', 'mA'), C('I1', 'I₁', 'mA'), C('I2', 'I₂', 'mA'), C('I3', 'I₃', 'mA'), C('Isum', 'I₁+I₂+I₃', 'mA', 'I1+I2+I3'), pctErr('Isum', 'It')], rows: 5 },
      { n: 'Study of series and parallel resistive circuits', cols: [C('Rc', 'R (calculated)', 'Ω'), C('Rm', 'R (measured)', 'Ω'), pctErr('Rm', 'Rc')], rows: 5 },
      { n: 'Verification of the superposition theorem', cols: [C('I1', 'I (E₁ only)', 'mA'), C('I2', 'I (E₂ only)', 'mA'), C('Ib', 'I (both)', 'mA'), C('Is', 'I₁+I₂', 'mA', 'I1+I2'), pctErr('Is', 'Ib')], rows: 4 },
      { n: "Verification of Thevenin's theorem", cols: [C('RL', 'Load', 'Ω'), C('Vth', 'Vth', 'V'), C('Rth', 'Rth', 'Ω'), C('ILm', 'I_L measured', 'mA'), C('ILc', 'I_L = Vth/(Rth+RL)', 'mA', 'Vth/(Rth+RL)*1000'), pctErr('ILm', 'ILc')], rows: 4 },
      { n: "Verification of Norton's theorem", cols: [C('RL', 'Load', 'Ω'), C('IN', 'I_N', 'mA'), C('RN', 'R_N', 'Ω'), C('ILm', 'I_L measured', 'mA'), C('ILc', 'I_L = I_N·R_N/(R_N+R_L)', 'mA', 'IN*RN/(RN+RL)'), pctErr('ILm', 'ILc')], rows: 4 },
      { n: 'Verification of the maximum power transfer theorem', cols: [C('RL', 'Load', 'Ω'), C('VL', 'V_L', 'V'), C('IL', 'I_L', 'mA'), C('P', 'Power', 'mW', 'VL*IL')], x: 'RL', y: 'P', rows: 10 },
    ],
    'EEE 1202': [
      { n: 'Study of an R-C series circuit (AC)', cols: [C('V', 'Supply', 'V'), C('VR', 'V_R', 'V'), C('VC', 'V_C', 'V'), C('I', 'I', 'mA'), C('Z', 'Z = V/I', 'Ω', 'V/(I/1000)'), C('ph', 'φ = tan⁻¹(V_C/V_R)', '°', 'atan(VC/VR)')], rows: 5 },
      { n: 'Study of an R-L series circuit (AC)', cols: [C('V', 'Supply', 'V'), C('VR', 'V_R', 'V'), C('VL', 'V_L', 'V'), C('I', 'I', 'mA'), C('Z', 'Z = V/I', 'Ω', 'V/(I/1000)'), C('ph', 'φ = tan⁻¹(V_L/V_R)', '°', 'atan(VL/VR)')], rows: 5 },
      { n: 'Study of series resonance (RLC)', cols: [C('f', 'Frequency', 'Hz'), C('I', 'Current', 'mA'), C('V', 'Supply', 'V'), C('Z', 'Z = V/I', 'Ω', 'V/(I/1000)')], x: 'f', y: 'I', rows: 12 },
      { n: 'Study of parallel resonance (RLC)', cols: [C('f', 'Frequency', 'Hz'), C('I', 'Current', 'mA'), C('V', 'Supply', 'V'), C('Z', 'Z = V/I', 'Ω', 'V/(I/1000)')], x: 'f', y: 'Z', rows: 12 },
      { n: 'Power factor improvement with a capacitor bank', cols: [C('C', 'Capacitance', 'µF'), C('V', 'V', 'V'), C('I', 'I', 'A'), C('P', 'Wattmeter', 'W'), C('pf', 'pf = P/(VI)', '', 'P/(V*I)')], x: 'C', y: 'pf', rows: 6 },
      { n: 'Measurement of power in a three-phase circuit (two-wattmeter method)', cols: [C('W1', 'W₁', 'W'), C('W2', 'W₂', 'W'), C('P', 'P = W₁+W₂', 'W', 'W1+W2'), C('pf', 'pf', '', 'cos(atan(sqrt(3)*(W1-W2)/(W1+W2)))')], rows: 5 },
      { n: 'Star and delta connection: line and phase quantities', cols: [C('VL', 'V_line', 'V'), C('VP', 'V_phase', 'V'), C('IL', 'I_line', 'A'), C('IP', 'I_phase', 'A'), C('rv', 'V_L/V_P', '', 'VL/VP'), C('ri', 'I_L/I_P', '', 'IL/IP')], rows: 4 },
      { n: 'Transient response of an R-C circuit', cols: [C('t', 'Time', 's'), C('Vc', 'V_C', 'V')], x: 't', y: 'Vc', rows: 12 },
    ],
    'EEE 1204': [
      { n: 'Study of the V-I characteristics of a p-n junction diode', cols: [C('Vd', 'V_D', 'V'), C('Id', 'I_D', 'mA')], x: 'Vd', y: 'Id', rows: 14 },
      { n: 'Study of the Zener diode characteristics and voltage regulation', cols: [C('Vin', 'V_in', 'V'), C('Vz', 'V_Z (out)', 'V'), C('Iz', 'I_Z', 'mA')], x: 'Vin', y: 'Vz', rows: 12 },
      { n: 'Study of a half-wave rectifier', cols: [C('Vm', 'V_m', 'V'), C('Vdc', 'V_dc measured', 'V'), C('Vt', 'V_dc = V_m/π', 'V', 'Vm/pi'), C('Vr', 'Ripple (rms)', 'V'), C('r', 'Ripple factor', '', 'Vr/Vdc'), pctErr('Vdc', 'Vt')], rows: 4 },
      { n: 'Study of a full-wave bridge rectifier', cols: [C('Vm', 'V_m', 'V'), C('Vdc', 'V_dc measured', 'V'), C('Vt', 'V_dc = 2V_m/π', 'V', '2*Vm/pi'), C('Vr', 'Ripple (rms)', 'V'), C('r', 'Ripple factor', '', 'Vr/Vdc'), pctErr('Vdc', 'Vt')], rows: 4 },
      { n: 'Study of clipper and clamper circuits', cols: [C('Vin', 'V_in', 'V'), C('Vout', 'V_out', 'V')], x: 'Vin', y: 'Vout', rows: 10 },
      { n: 'Input characteristics of a BJT (common emitter)', cols: [C('VBE', 'V_BE', 'V'), C('IB', 'I_B', 'µA')], x: 'VBE', y: 'IB', rows: 12 },
      { n: 'Output characteristics of a BJT (common emitter)', cols: [C('VCE', 'V_CE', 'V'), C('IC', 'I_C', 'mA')], x: 'VCE', y: 'IC', rows: 12 },
      { n: 'Study of BJT biasing and β', cols: [C('IB', 'I_B', 'µA'), C('IC', 'I_C', 'mA'), C('VCE', 'V_CE', 'V'), C('b', 'β = I_C/I_B', '', 'IC*1000/IB')], rows: 6 },
    ],
    'EEE 2104': [
      { n: 'Study of an inverting amplifier using an op-amp', cols: [C('Vin', 'V_in', 'V'), C('Vo', 'V_out', 'V'), C('Rf', 'R_f', 'kΩ'), C('R1', 'R₁', 'kΩ'), C('Am', 'Gain (measured)', '', 'Vo/Vin'), C('At', 'Gain = −R_f/R₁', '', '-Rf/R1')], x: 'Vin', y: 'Vo', rows: 8 },
      { n: 'Study of a non-inverting amplifier using an op-amp', cols: [C('Vin', 'V_in', 'V'), C('Vo', 'V_out', 'V'), C('Rf', 'R_f', 'kΩ'), C('R1', 'R₁', 'kΩ'), C('Am', 'Gain (measured)', '', 'Vo/Vin'), C('At', 'Gain = 1+R_f/R₁', '', '1+Rf/R1')], x: 'Vin', y: 'Vo', rows: 8 },
      { n: 'Frequency response of a CE amplifier', cols: [C('f', 'Frequency', 'Hz'), C('Vi', 'V_in', 'mV'), C('Vo', 'V_out', 'mV'), C('G', 'Gain', 'dB', '20*log10(Vo/Vi)')], x: 'f', y: 'G', rows: 14, logx: true },
      { n: 'Study of an op-amp integrator and differentiator', cols: [C('f', 'Frequency', 'Hz'), C('Vi', 'V_in (p-p)', 'V'), C('Vo', 'V_out (p-p)', 'V'), C('A', 'Gain', '', 'Vo/Vi')], x: 'f', y: 'A', rows: 8 },
      { n: 'Study of active low-pass / high-pass filters', cols: [C('f', 'Frequency', 'Hz'), C('Vi', 'V_in', 'V'), C('Vo', 'V_out', 'V'), C('G', 'Gain', 'dB', '20*log10(Vo/Vi)')], x: 'f', y: 'G', rows: 14, logx: true },
      { n: 'RC phase-shift oscillator', cols: [C('R', 'R', 'kΩ'), C('Cn', 'C', 'nF'), C('fm', 'f measured', 'Hz'), C('ft', 'f = 1/(2π√6 RC)', 'Hz', '1/(2*pi*sqrt(6)*R*1000*Cn*1e-9)'), pctErr('fm', 'ft')], rows: 3 },
      { n: 'Wien bridge oscillator', cols: [C('R', 'R', 'kΩ'), C('Cn', 'C', 'nF'), C('fm', 'f measured', 'Hz'), C('ft', 'f = 1/(2πRC)', 'Hz', '1/(2*pi*R*1000*Cn*1e-9)'), pctErr('fm', 'ft')], rows: 3 },
      { n: '555 timer as an astable multivibrator', cols: [C('RA', 'R_A', 'kΩ'), C('RB', 'R_B', 'kΩ'), C('Cu', 'C', 'µF'), C('fm', 'f measured', 'Hz'), C('ft', 'f = 1.44/((R_A+2R_B)C)', 'Hz', '1.44/((RA+2*RB)*1000*Cu*1e-6)'), C('D', 'Duty cycle', '%', '(RA+RB)/(RA+2*RB)*100')], rows: 3 },
    ],
    'EEE 2114': [
      truth('Verification of basic logic gates (AND, OR, NOT, NAND, NOR, XOR)', ['A', 'B'], ['AND', 'OR', 'NAND', 'NOR', 'XOR']),
      truth('Implementation of a half adder and half subtractor', ['A', 'B'], ['Sum', 'Carry', 'Diff', 'Borrow']),
      truth('Implementation of a full adder', ['A', 'B', 'Cin'], ['Sum', 'Cout']),
      truth('Study of a 4-to-1 multiplexer', ['S1', 'S0'], ['Y']),
      truth('Study of a 2-to-4 decoder', ['A', 'B'], ['Y0', 'Y1', 'Y2', 'Y3']),
      { n: 'Study of SR, JK, D and T flip-flops', kind: 'truth', cols: [C('CLK', 'CLK', ''), C('J', 'J / S / D / T', ''), C('K', 'K / R', ''), C('Qn', 'Qₙ', ''), C('Qn1', 'Qₙ₊₁', '')], rows: 8 },
      { n: 'Design of a binary / BCD counter', kind: 'truth', cols: [C('CLK', 'Pulse', ''), C('Q3', 'Q₃', ''), C('Q2', 'Q₂', ''), C('Q1', 'Q₁', ''), C('Q0', 'Q₀', ''), C('Dec', 'Decimal', '')], rows: 10 },
    ],
    'EEE 2208': [
      { n: 'Open-circuit characteristics (OCC) of a separately excited DC generator', cols: [C('If', 'Field current', 'A'), C('Eg', 'Generated EMF', 'V')], x: 'If', y: 'Eg', rows: 12 },
      { n: 'Load characteristics of a DC shunt generator', cols: [C('IL', 'Load current', 'A'), C('VT', 'Terminal voltage', 'V'), C('P', 'Output P = V_T·I_L', 'W', 'VT*IL')], x: 'IL', y: 'VT', rows: 8 },
      { n: 'Speed control of a DC shunt motor (field control)', cols: [C('If', 'Field current', 'A'), C('N', 'Speed', 'rpm')], x: 'If', y: 'N', rows: 8 },
      { n: 'Speed control of a DC shunt motor (armature control)', cols: [C('Va', 'Armature voltage', 'V'), C('N', 'Speed', 'rpm')], x: 'Va', y: 'N', rows: 8 },
      { n: 'Load test of a DC shunt motor (brake test)', cols: [C('V', 'V', 'V'), C('I', 'I', 'A'), C('F1', 'S₁', 'kg'), C('F2', 'S₂', 'kg'), C('N', 'Speed', 'rpm'), C('r', 'Pulley radius', 'm'), C('T', 'T = (S₁−S₂)·9.81·r', 'N·m', '(F1-F2)*9.81*r'), C('Po', 'P_out = 2πNT/60', 'W', '2*pi*N*T/60'), C('eff', 'η', '%', 'Po/(V*I)*100')], x: 'Po', y: 'eff', rows: 6 },
      { n: 'Open-circuit test of a single-phase transformer', cols: [C('V0', 'V₀', 'V'), C('I0', 'I₀', 'A'), C('P0', 'P₀', 'W'), C('pf', 'cos φ₀ = P₀/(V₀I₀)', '', 'P0/(V0*I0)'), C('Rc', 'R_c = V₀²/P₀', 'Ω', 'V0^2/P0'), C('Xm', 'X_m = V₀/(I₀ sin φ₀)', 'Ω', 'V0/(I0*sqrt(1-(P0/(V0*I0))^2))')], rows: 3 },
      { n: 'Short-circuit test of a single-phase transformer', cols: [C('Vsc', 'V_sc', 'V'), C('Isc', 'I_sc', 'A'), C('Psc', 'P_sc', 'W'), C('Req', 'R_eq = P/I²', 'Ω', 'Psc/Isc^2'), C('Zeq', 'Z_eq = V/I', 'Ω', 'Vsc/Isc'), C('Xeq', 'X_eq', 'Ω', 'sqrt(Zeq^2-Req^2)')], rows: 3 },
      { n: 'Efficiency and regulation of a single-phase transformer (load test)', cols: [C('V1', 'V₁', 'V'), C('I1', 'I₁', 'A'), C('W1', 'P_in', 'W'), C('V2', 'V₂', 'V'), C('I2', 'I₂', 'A'), C('eff', 'η = V₂I₂/P_in', '%', 'V2*I2/W1*100')], x: 'I2', y: 'eff', rows: 6 },
      { n: 'Polarity and turns-ratio test of a transformer', cols: [C('V1', 'V₁', 'V'), C('V2', 'V₂', 'V'), C('a', 'a = V₁/V₂', '', 'V1/V2')], rows: 4 },
    ],
    'EEE 2212': [
      { n: 'Calibration of an ammeter / voltmeter', cols: [C('Std', 'Standard reading', ''), C('M', 'Meter reading', ''), C('E', 'Error = M − Std', '', 'M-Std'), C('pe', '% error', '%', '(M-Std)/Std*100')], x: 'Std', y: 'pe', rows: 8 },
      { n: 'Measurement of medium resistance by Wheatstone bridge', cols: [C('P', 'P', 'Ω'), C('Q', 'Q', 'Ω'), C('S', 'S (balance)', 'Ω'), C('Rx', 'R = (Q/P)·S', 'Ω', 'Q/P*S'), C('Ra', 'Actual', 'Ω'), pctErr('Rx', 'Ra')], rows: 4 },
      { n: 'Measurement of low resistance by Kelvin double bridge', cols: [C('Q', 'Q', 'Ω'), C('M', 'M', 'Ω'), C('S', 'S', 'Ω'), C('Rx', 'R = (Q/M)·S', 'Ω', 'Q/M*S')], rows: 4 },
      { n: 'Measurement of inductance by Maxwell bridge', cols: [C('R2', 'R₂', 'Ω'), C('R3', 'R₃', 'Ω'), C('R4', 'R₄', 'Ω'), C('C4', 'C₄', 'µF'), C('Lx', 'L = R₂R₃C₄', 'mH', 'R2*R3*C4*1e-6*1000'), C('Rx', 'R = R₂R₃/R₄', 'Ω', 'R2*R3/R4')], rows: 3 },
      { n: 'Measurement of capacitance by Schering bridge', cols: [C('R3', 'R₃', 'Ω'), C('R4', 'R₄', 'Ω'), C('C2', 'C₂', 'µF'), C('C4', 'C₄', 'µF'), C('Cx', 'C = C₂R₄/R₃', 'µF', 'C2*R4/R3'), C('D', 'D = ωC₄R₄', '', '2*pi*50*C4*1e-6*R4')], rows: 3 },
      { n: 'Measurement of three-phase power by two-wattmeter method', cols: [C('W1', 'W₁', 'W'), C('W2', 'W₂', 'W'), C('P', 'P = W₁+W₂', 'W', 'W1+W2'), C('ph', 'φ', '°', 'atan(sqrt(3)*(W1-W2)/(W1+W2))'), C('pf', 'pf = cos φ', '', 'cos(ph)')], rows: 5 },
      { n: 'Calibration of a single-phase energy meter', cols: [C('V', 'V', 'V'), C('I', 'I', 'A'), C('pf', 'pf', ''), C('t', 'Time', 's'), C('n', 'Revolutions', ''), C('K', 'Meter constant', 'rev/kWh'), C('Em', 'E (meter)', 'kWh', 'n/K'), C('Et', 'E (true)', 'kWh', 'V*I*pf*t/3600000'), pctErr('Em', 'Et')], rows: 4 },
      { n: 'Displacement measurement with an LVDT', cols: [C('x', 'Displacement', 'mm'), C('Vo', 'Output', 'V')], x: 'x', y: 'Vo', rows: 10 },
      { n: 'Temperature measurement with a thermocouple / RTD', cols: [C('T', 'Temperature', '°C'), C('Vo', 'Output', 'mV')], x: 'T', y: 'Vo', rows: 10 },
    ],
    'EEE 2214': [
      { n: 'Voltage transfer characteristics (VTC) of a CMOS inverter', cols: [C('Vin', 'V_in', 'V'), C('Vout', 'V_out', 'V')], x: 'Vin', y: 'Vout', rows: 14 },
      { n: 'I_D–V_DS characteristics of an NMOS / PMOS transistor', cols: [C('VDS', 'V_DS', 'V'), C('ID', 'I_D', 'µA'), C('VGS', 'V_GS', 'V')], x: 'VDS', y: 'ID', rows: 12 },
      { n: 'I_D–V_GS (transfer) characteristics and threshold voltage', cols: [C('VGS', 'V_GS', 'V'), C('ID', 'I_D', 'µA'), C('sq', '√I_D', '', 'sqrt(ID)')], x: 'VGS', y: 'sq', rows: 12 },
      { n: 'Propagation delay of a CMOS inverter', cols: [C('CL', 'Load C', 'fF'), C('tHL', 't_pHL', 'ps'), C('tLH', 't_pLH', 'ps'), C('tp', 't_p = (t_pHL+t_pLH)/2', 'ps', '(tHL+tLH)/2')], x: 'CL', y: 'tp', rows: 6 },
      truth('Design and simulation of CMOS NAND / NOR gates', ['A', 'B'], ['NAND', 'NOR']),
      { n: 'Ring oscillator: frequency vs number of stages', cols: [C('N', 'Stages', ''), C('tp', 'Stage delay', 'ps'), C('fm', 'f (simulated)', 'GHz'), C('ft', 'f = 1/(2N·t_p)', 'GHz', '1/(2*N*tp*1e-12)/1e9')], x: 'N', y: 'fm', rows: 5 },
    ],
    'EEE 3106': [
      { n: 'Step response of a first-order system', cols: [C('t', 'Time', 's'), C('y', 'Output', 'V')], x: 't', y: 'y', rows: 14 },
      { n: 'Step response of a second-order system', cols: [C('z', 'ζ', ''), C('wn', 'ωₙ', 'rad/s'), C('Mp', 'M_p = e^(−ζπ/√(1−ζ²))', '%', 'exp(-z*pi/sqrt(1-z^2))*100'), C('ts', 't_s = 4/(ζωₙ)', 's', '4/(z*wn)'), C('tp', 't_p = π/(ωₙ√(1−ζ²))', 's', 'pi/(wn*sqrt(1-z^2))')], rows: 5 },
      { n: 'Speed–voltage characteristics of a DC servo motor', cols: [C('V', 'Input voltage', 'V'), C('N', 'Speed', 'rpm')], x: 'V', y: 'N', rows: 10 },
      { n: 'Frequency response (Bode plot) of a system', cols: [C('f', 'Frequency', 'Hz'), C('Vi', 'V_in', 'V'), C('Vo', 'V_out', 'V'), C('G', 'Gain', 'dB', '20*log10(Vo/Vi)')], x: 'f', y: 'G', rows: 14, logx: true },
    ],
    'EEE 3108': [
      { n: 'No-load and blocked-rotor tests of a three-phase induction motor', cols: [C('V', 'V_line', 'V'), C('I', 'I_line', 'A'), C('P', 'P (total)', 'W'), C('pf', 'pf = P/(√3 VI)', '', 'P/(sqrt(3)*V*I)'), C('Z', 'Z per phase', 'Ω', 'V/(sqrt(3)*I)')], rows: 4 },
      { n: 'Load test of a three-phase induction motor', cols: [C('V', 'V', 'V'), C('I', 'I', 'A'), C('P', 'P_in', 'W'), C('N', 'Speed', 'rpm'), C('Ns', 'N_s', 'rpm'), C('s', 'Slip', '%', '(Ns-N)/Ns*100'), C('pf', 'pf', '', 'P/(sqrt(3)*V*I)')], x: 'P', y: 's', rows: 6 },
      { n: 'Open- and short-circuit characteristics of an alternator', cols: [C('If', 'Field current', 'A'), C('Eoc', 'E (open circuit)', 'V'), C('Isc', 'I (short circuit)', 'A'), C('Zs', 'Z_s = E/I_sc', 'Ω', 'Eoc/Isc')], x: 'If', y: 'Eoc', rows: 10 },
      { n: 'V-curves of a synchronous motor', cols: [C('If', 'Field current', 'A'), C('Ia', 'Armature current', 'A'), C('pf', 'Power factor', '')], x: 'If', y: 'Ia', rows: 10 },
      { n: 'Parallel operation of alternators (synchronisation)', cols: [C('V1', 'V (bus)', 'V'), C('V2', 'V (incoming)', 'V'), C('f1', 'f (bus)', 'Hz'), C('f2', 'f (incoming)', 'Hz')], rows: 4 },
    ],
    'EEE 3118': [
      { n: 'Amplitude modulation and modulation index', cols: [C('Vmax', 'V_max', 'V'), C('Vmin', 'V_min', 'V'), C('m', 'm = (V_max−V_min)/(V_max+V_min)', '', '(Vmax-Vmin)/(Vmax+Vmin)'), C('pct', 'Modulation', '%', 'm*100')], rows: 5 },
      { n: 'Frequency modulation and modulation index', cols: [C('fm', 'f_m', 'kHz'), C('df', 'Δf', 'kHz'), C('b', 'β = Δf/f_m', '', 'df/fm'), C('BW', 'Carson BW = 2(Δf+f_m)', 'kHz', '2*(df+fm)')], rows: 5 },
      { n: 'Sampling and reconstruction of a signal', cols: [C('fs', 'f_s', 'kHz'), C('fm', 'f_m', 'kHz'), C('r', 'f_s/f_m', '', 'fs/fm')], rows: 5 },
    ],
    'EEE 3204': [
      { n: 'V-I characteristics of an SCR', cols: [C('VAK', 'V_AK', 'V'), C('IA', 'I_A', 'mA'), C('IG', 'I_G', 'mA')], x: 'VAK', y: 'IA', rows: 12 },
      { n: 'Single-phase half-wave controlled rectifier', cols: [C('a', 'Firing angle α', '°'), C('Vm', 'V_m', 'V'), C('Vdc', 'V_dc measured', 'V'), C('Vt', 'V_dc = V_m(1+cos α)/2π', 'V', 'Vm*(1+cos(a))/(2*pi)')], x: 'a', y: 'Vdc', rows: 7 },
      { n: 'Single-phase full-wave controlled rectifier', cols: [C('a', 'Firing angle α', '°'), C('Vm', 'V_m', 'V'), C('Vdc', 'V_dc measured', 'V'), C('Vt', 'V_dc = V_m(1+cos α)/π', 'V', 'Vm*(1+cos(a))/pi')], x: 'a', y: 'Vdc', rows: 7 },
      { n: 'DC–DC buck chopper', cols: [C('D', 'Duty cycle', '%'), C('Vs', 'V_s', 'V'), C('Vo', 'V_o measured', 'V'), C('Vt', 'V_o = D·V_s', 'V', 'D/100*Vs')], x: 'D', y: 'Vo', rows: 8 },
      { n: 'DC–DC boost converter', cols: [C('D', 'Duty cycle', '%'), C('Vs', 'V_s', 'V'), C('Vo', 'V_o measured', 'V'), C('Vt', 'V_o = V_s/(1−D)', 'V', 'Vs/(1-D/100)')], x: 'D', y: 'Vo', rows: 8 },
    ],
    'EEE 3212': [
      { n: 'Performance of a short / medium transmission line model', cols: [C('Vs', 'V_s', 'V'), C('Is', 'I_s', 'A'), C('Ps', 'P_s', 'W'), C('Vr', 'V_r', 'V'), C('Ir', 'I_r', 'A'), C('Pr', 'P_r', 'W'), C('reg', 'Regulation', '%', '(Vs-Vr)/Vr*100'), C('eff', 'η', '%', 'Pr/Ps*100')], x: 'Ir', y: 'reg', rows: 6 },
      { n: 'Ferranti effect in a long line', cols: [C('Vs', 'V_s', 'V'), C('Vr', 'V_r (no load)', 'V'), C('rise', 'Rise', '%', '(Vr-Vs)/Vs*100')], rows: 4 },
      { n: 'Characteristics of an IDMT over-current relay', cols: [C('I', 'Fault current', 'A'), C('PS', 'Plug setting', 'A'), C('PSM', 'PSM = I/PS', '', 'I/PS'), C('t', 'Operating time', 's')], x: 'PSM', y: 't', rows: 8 },
    ],
    'EEE 4212': [
      { n: 'Characteristics of an IDMT over-current relay', cols: [C('I', 'Fault current', 'A'), C('PS', 'Plug setting', 'A'), C('PSM', 'PSM = I/PS', '', 'I/PS'), C('t', 'Operating time', 's')], x: 'PSM', y: 't', rows: 8 },
      { n: 'Time–current characteristics of a fuse / MCB', cols: [C('I', 'Current', 'A'), C('t', 'Blowing time', 's')], x: 'I', y: 't', rows: 8 },
      { n: 'Differential protection of a transformer', cols: [C('I1', 'I (primary CT)', 'A'), C('I2', 'I (secondary CT)', 'A'), C('Id', 'I_diff = |I₁−I₂|', 'A', 'abs(I1-I2)')], rows: 5 },
    ],
    'EEE 4218': [
      { n: 'VSWR and reflection coefficient measurement', cols: [C('Vmax', 'V_max', 'mV'), C('Vmin', 'V_min', 'mV'), C('S', 'VSWR', '', 'Vmax/Vmin'), C('G', '|Γ| = (S−1)/(S+1)', '', '(S-1)/(S+1)')], rows: 5 },
      { n: 'Radiation pattern of an antenna', cols: [C('th', 'Angle', '°'), C('P', 'Received power', 'dBm')], x: 'th', y: 'P', rows: 19 },
    ],
    'Phy 1112': [
      { n: "Determination of g by a compound pendulum", cols: [C('L', 'Length', 'cm'), C('t', 'Time for 20 osc.', 's'), C('T', 'T = t/20', 's', 't/20'), C('g', 'g = 4π²L/T²', 'm/s²', '4*pi^2*(L/100)/T^2')], x: 'L', y: 'T', rows: 8 },
      { n: "Determination of Young's modulus (Searle's method)", cols: [C('M', 'Load', 'kg'), C('e', 'Extension', 'mm')], x: 'M', y: 'e', rows: 8 },
      { n: 'Determination of the focal length of a convex lens', cols: [C('u', 'u', 'cm'), C('v', 'v', 'cm'), C('f', 'f = uv/(u+v)', 'cm', 'u*v/(u+v)')], rows: 6 },
      { n: 'Verification of the laws of a sonometer', cols: [C('T', 'Tension', 'N'), C('l', 'Resonating length', 'cm'), C('n', 'Frequency', 'Hz')], x: 'T', y: 'l', rows: 6 },
    ],
    'Chem 1212': [
      { n: 'Standardisation of a solution by titration', cols: [C('Vi', 'Initial burette', 'mL'), C('Vf', 'Final burette', 'mL'), C('V', 'Volume used', 'mL', 'Vf-Vi')], rows: 4 },
      { n: 'Estimation of Fe²⁺ / Cu²⁺ by titration', cols: [C('Vi', 'Initial burette', 'mL'), C('Vf', 'Final burette', 'mL'), C('V', 'Volume used', 'mL', 'Vf-Vi')], rows: 4 },
    ],
  };
  L['EEE 4142'] = L['EEE 3212'];
  const BLANK = { n: 'Blank table', cols: [C('x', 'x', ''), C('y', 'y', '')], x: 'x', y: 'y', rows: 8 };
  const TRUTH = truth('Truth table', ['A', 'B'], ['Y']);
  window.LAB_TEMPLATES = { byCourse: L, blank: BLANK, truth: TRUTH };
})();
