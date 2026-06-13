#!/usr/bin/env python3
"""Generoi söpöt ankka-SVG:t sivustolle. Aja: python3 gen_ducks.py"""
import os

OUT = os.path.dirname(os.path.abspath(__file__))

# (tiedosto, vartalo, siipi, nokka, vesi, korostus, lisävaruste)
DUCKS = [
    ("duck-onni",   "#ffd23f", "#f4b400", "#ff7a00", "#2fb6c9", "#fff3c4", "sunglasses"),
    ("duck-pulla",  "#ffffff", "#e6e6e6", "#ff8a3d", "#37c2d6", "#f3f6f8", "sunhat"),
    ("duck-tapio",  "#caa472", "#a9824f", "#2f6f3e", "#3aa6b9", "#e9dcc4", "leaf"),
    ("duck-roosa",  "#ffb3c7", "#ff8fab", "#ff6f91", "#39c5d8", "#ffe3ec", "flower"),
    ("duck-veikko", "#7fb8 e",  "#5fa3d0", "#ffb02e", "#2fb6c9", "#dcebf7", "snorkel"),
    ("duck-aurora", "#bdf0c4", "#94e0a0", "#ff9f1c", "#34c0d2", "#e3f9e8", "crown"),
]
# korjaa kirjoitusvirhe yllä
DUCKS[4] = ("duck-veikko", "#7fb8ee", "#5fa3d0", "#ffb02e", "#2fb6c9", "#dcebf7", "snorkel")


def accessory(kind):
    if kind == "sunglasses":
        return '''
  <g stroke="#0b3c49" stroke-width="4" fill="#0b3c49">
    <rect x="176" y="120" width="34" height="22" rx="6"/>
    <rect x="214" y="120" width="34" height="22" rx="6"/>
    <line x1="210" y1="128" x2="214" y2="128"/>
    <line x1="176" y1="126" x2="160" y2="120"/>
  </g>
  <rect x="181" y="124" width="10" height="6" rx="2" fill="#5fd0e0" opacity="0.6"/>
  <rect x="219" y="124" width="10" height="6" rx="2" fill="#5fd0e0" opacity="0.6"/>'''
    if kind == "sunhat":
        return '''
  <g>
    <ellipse cx="205" cy="96" rx="62" ry="16" fill="#ffcf6b"/>
    <path d="M170 96 q35 -46 70 0 Z" fill="#ffe39a"/>
    <ellipse cx="205" cy="96" rx="62" ry="16" fill="none" stroke="#e0a93f" stroke-width="2"/>
    <path d="M170 92 q35 14 70 0" fill="none" stroke="#ff7a8a" stroke-width="6" stroke-linecap="round"/>
  </g>'''
    if kind == "leaf":
        return '''
  <g transform="translate(196 84) rotate(-18)">
    <path d="M0 0 q26 -10 40 14 q-26 10 -40 -14 Z" fill="#3f9e57"/>
    <path d="M4 2 q18 -2 30 12" fill="none" stroke="#2f6f3e" stroke-width="2"/>
  </g>'''
    if kind == "flower":
        return '''
  <g transform="translate(214 104)">
    <g fill="#ff5d8f">
      <circle cx="0" cy="-10" r="8"/><circle cx="10" cy="-3" r="8"/>
      <circle cx="6" cy="9" r="8"/><circle cx="-6" cy="9" r="8"/>
      <circle cx="-10" cy="-3" r="8"/>
    </g>
    <circle cx="0" cy="0" r="6" fill="#ffd23f"/>
  </g>'''
    if kind == "snorkel":
        return '''
  <g>
    <path d="M250 118 q26 -6 26 18 v36" fill="none" stroke="#ff4d4d" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="236" cy="132" rx="20" ry="14" fill="#bfeff7" opacity="0.8" stroke="#2f95a8" stroke-width="4"/>
  </g>'''
    if kind == "crown":
        return '''
  <g transform="translate(176 80)">
    <path d="M0 24 L0 6 L12 16 L24 0 L36 16 L48 6 L48 24 Z" fill="#ffcf3f" stroke="#e0a93f" stroke-width="2"/>
    <circle cx="8" cy="8" r="2.5" fill="#ff5d8f"/>
    <circle cx="24" cy="2" r="3" fill="#5fd0e0"/>
    <circle cx="40" cy="8" r="2.5" fill="#ff5d8f"/>
  </g>'''
    return ""


TEMPLATE = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="Ankka">
  <defs>
    <clipPath id="round"><rect x="0" y="0" width="320" height="320" rx="28"/></clipPath>
  </defs>
  <g clip-path="url(#round)">
    <!-- tausta -->
    <rect width="320" height="320" fill="{highlight}"/>
    <circle cx="60" cy="56" r="34" fill="#fff7d6" opacity="0.8"/>
    <!-- lampi -->
    <rect x="0" y="214" width="320" height="106" fill="{water}"/>
    <path d="M0 214 q40 -16 80 0 t80 0 t80 0 t80 0 V230 H0 Z" fill="{water}" opacity="0.6"/>
    <ellipse cx="160" cy="246" rx="120" ry="20" fill="#ffffff" opacity="0.15"/>
    <!-- heijastus -->
    <ellipse cx="170" cy="262" rx="92" ry="22" fill="#000" opacity="0.05"/>

    <!-- vartalo -->
    <ellipse cx="170" cy="214" rx="96" ry="62" fill="{body}"/>
    <!-- pyrstö -->
    <path d="M82 200 q-34 -14 -44 -2 q22 18 50 12 Z" fill="{body}"/>
    <!-- siipi -->
    <path d="M120 196 q56 -16 100 14 q-46 36 -100 8 Z" fill="{wing}"/>
    <path d="M150 206 q34 -6 60 10" fill="none" stroke="{body}" stroke-width="3" opacity="0.5"/>

    <!-- kaula & pää -->
    <path d="M214 196 q8 -56 8 -70 q22 -16 44 4 q14 50 -10 74 Z" fill="{body}"/>
    <circle cx="218" cy="128" r="42" fill="{body}"/>
    <!-- nokka -->
    <path d="M252 126 q56 2 56 22 q-26 22 -56 8 Z" fill="{beak}"/>
    <path d="M252 138 q26 6 50 2" fill="none" stroke="#00000022" stroke-width="2"/>
    <!-- poski -->
    <circle cx="206" cy="142" r="9" fill="#ff9eb3" opacity="0.5"/>
    <!-- silmä -->
    <circle cx="224" cy="116" r="9" fill="#fff"/>
    <circle cx="226" cy="117" r="5.4" fill="#0b3c49"/>
    <circle cx="228" cy="115" r="1.8" fill="#fff"/>
{acc}
  </g>
  <rect x="1.5" y="1.5" width="317" height="317" rx="28" fill="none" stroke="#0b3c49" stroke-width="3" opacity="0.12"/>
</svg>
'''

for name, body, wing, beak, water, highlight, acc in DUCKS:
    svg = TEMPLATE.format(body=body, wing=wing, beak=beak, water=water,
                          highlight=highlight, acc=accessory(acc))
    with open(os.path.join(OUT, name + ".svg"), "w") as f:
        f.write(svg)
    print("wrote", name + ".svg")
