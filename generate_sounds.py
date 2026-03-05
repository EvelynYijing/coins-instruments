import math
import os
import struct
import wave

SAMPLE_RATE = 44100
BASE_DIR = "assets/sounds"

PROFILES = {
    "lyra": (440.0, [1.0, 0.45, 0.22, 0.1], 0.01, 1.1),
    "aulos": (392.0, [1.0, 0.35, 0.28, 0.18], 0.02, 1.0),
    "laute": (329.63, [1.0, 0.5, 0.25, 0.08], 0.01, 1.0),
    "drehleier": (293.66, [1.0, 0.42, 0.35, 0.16], 0.015, 1.2),
    "viola": (392.0, [1.0, 0.6, 0.32, 0.14], 0.03, 1.3),
    "cembalo": (523.25, [1.0, 0.3, 0.22, 0.2], 0.005, 0.9),
    "fortepiano": (261.63, [1.0, 0.38, 0.2, 0.1], 0.01, 1.1),
    "violine": (659.25, [1.0, 0.55, 0.25, 0.15], 0.04, 1.35),
    "klavier": (329.63, [1.0, 0.33, 0.2, 0.12], 0.01, 1.15),
    "synth": (220.0, [1.0, 0.9, 0.3, 0.08], 0.02, 1.0),
    "laser": (660.0, [1.0, 0.8, 0.5, 0.2], 0.005, 0.8),
}


def generate_tone(file_path: str, freq: float, harmonics: list[float], attack: float, decay: float) -> None:
    duration = 1.5
    frames = int(duration * SAMPLE_RATE)

    with wave.open(file_path, "w") as wav_file:
        wav_file.setnchannels(1)
        wav_file.setsampwidth(2)
        wav_file.setframerate(SAMPLE_RATE)

        data = bytearray()
        for i in range(frames):
            t = i / SAMPLE_RATE

            if t < attack:
                envelope = t / attack
            else:
                release_t = max(0.0, t - attack)
                envelope = math.exp(-release_t / decay)

            vibrato = 1.0 + 0.004 * math.sin(2 * math.pi * 5.3 * t)

            sample = 0.0
            for harmonic_index, amplitude in enumerate(harmonics, start=1):
                sample += amplitude * math.sin(2 * math.pi * freq * harmonic_index * vibrato * t)

            sample *= envelope * 0.22
            sample = max(-1.0, min(1.0, sample))
            data += struct.pack("<h", int(sample * 32767))

        wav_file.writeframes(data)


def main() -> None:
    os.makedirs(BASE_DIR, exist_ok=True)

    for name, (freq, harmonics, attack, decay) in PROFILES.items():
        output_path = os.path.join(BASE_DIR, f"{name}.wav")
        generate_tone(output_path, freq, harmonics, attack, decay)

    print(f"Generated {len(PROFILES)} files in {BASE_DIR}")


if __name__ == "__main__":
    main()
