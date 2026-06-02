export function calculateVelocity(distance, time) {
    if (time === 0) return "Waktu tidak boleh nol (0).";
    const res = distance / time;
    return `Kecepatan (v) = ${res.toFixed(2)} m/s`;
}

export function calculateAcceleration(vInitial, vFinal, time) {
    if (time === 0) return "Waktu tidak boleh nol (0).";
    const res = (vFinal - vInitial) / time;
    return `Percepatan (a) = ${res.toFixed(2)} m/s²`;
}

export function calculateFnet(mass, accel) {
    const res = mass * accel;
    return `Gaya Bersih (F) = ${res.toFixed(2)} N`;
}