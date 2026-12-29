import React from 'react';

// Articulated pixel-traced pure-vector hen (100% derived from public/assets/animals/chicken.svg).
// All 5 layers (leftLeg, rightLeg, tail, body, head) are STRICTLY mutually exclusive so there
// is NEVER a duplicate head or tail during eating/walking, with tiny neck/tail joint caps to
// prevent gaps when bending!

const LEFT_LEG = (
  <>
    <path fill="#c98a32" d="M42 99h16v1h-16zM43 100h7v1h-7zM55 100h1v1h-1zM44 101h6v1h-6zM44 102h6v1h-6zM45 103h5v1h-5zM45 104h6v1h-6zM46 105h5v1h-5zM46 106h6v1h-6zM47 107h5v1h-5zM47 108h6v1h-6zM48 109h5v1h-5zM48 110h6v1h-6zM48 111h6v1h-6zM49 112h6v1h-6zM49 113h7v1h-7zM48 114h9v1h-9zM47 115h11v1h-11zM47 116h20v1h-20zM46 117h21v1h-21zM47 118h20v1h-20zM47 119h28v1h-28zM46 120h24v1h-24zM46 121h5v1h-5zM61 121h10v1h-10zM47 122h1v1h-1z" />
    <path fill="#d8993f" d="M46 102h1v1h-1zM46 103h1v1h-1zM46 104h1v1h-1zM48 104h1v1h-1zM47 105h1v1h-1zM49 105h1v1h-1zM49 106h1v1h-1zM50 107h1v1h-1zM51 109h1v1h-1zM52 110h1v1h-1zM52 112h2v1h-2zM52 113h1v1h-1zM54 113h1v1h-1zM50 114h3v1h-3zM50 115h1v1h-1zM55 115h1v1h-1zM50 116h1v1h-1zM55 116h2v1h-2zM50 117h1v1h-1zM56 117h1v1h-1zM58 117h3v1h-3zM59 118h1v1h-1zM64 118h1v1h-1zM62 119h4v1h-4zM65 120h1v1h-1z" />
    <path fill="#cdae8b" d="M49 99h1v1h-1zM43 100h1v1h-1zM45 100h2v1h-2zM49 100h1v1h-1zM48 110h1v1h-1zM55 113h1v1h-1zM47 115h1v1h-1zM57 115h1v1h-1zM61 116h1v1h-1zM63 116h1v1h-1zM65 116h1v1h-1zM46 117h1v1h-1zM47 119h1v1h-1zM68 119h1v1h-1zM69 120h1v1h-1zM46 121h1v1h-1zM63 121h1v1h-1zM70 121h1v1h-1z" />
    <path fill="#dea44f" d="M47 103h1v1h-1zM47 104h1v1h-1zM48 105h1v1h-1zM47 106h2v1h-2zM48 107h2v1h-2zM48 108h4v1h-4zM49 109h2v1h-2zM49 110h3v1h-3zM50 111h3v1h-3zM50 112h2v1h-2zM50 113h2v1h-2zM49 115h1v1h-1zM57 116h1v1h-1zM49 117h1v1h-1zM57 117h1v1h-1zM49 118h1v1h-1zM60 118h4v1h-4z" />
    <path fill="#d1914a" d="M45 101h1v1h-1zM45 102h1v1h-1zM47 102h1v1h-1zM50 106h1v1h-1zM53 111h1v1h-1zM55 114h1v1h-1zM48 115h1v1h-1zM58 118h1v1h-1zM65 118h1v1h-1zM48 119h2v1h-2zM58 119h4v1h-4zM66 119h1v1h-1zM49 120h2v1h-2zM61 120h4v1h-4zM66 120h1v1h-1z" />
    <path fill="#d1a05b" d="M44 101h1v1h-1zM45 103h1v1h-1zM46 105h1v1h-1zM47 107h1v1h-1zM51 107h1v1h-1zM48 109h1v1h-1zM52 109h1v1h-1zM49 111h1v1h-1zM49 112h1v1h-1zM49 113h1v1h-1zM48 114h2v1h-2zM56 115h1v1h-1zM49 116h1v1h-1zM58 116h3v1h-3z" />
    <path fill="#d1b99b" d="M45 99h4v1h-4zM50 99h1v1h-1zM44 102h1v1h-1zM51 106h1v1h-1zM47 108h1v1h-1zM53 110h1v1h-1zM48 111h1v1h-1zM62 116h1v1h-1zM69 119h3v1h-3zM46 120h1v1h-1zM61 121h2v1h-2zM68 121h1v1h-1zM47 122h1v1h-1z" />
    <path fill="#d08c30" d="M48 103h1v1h-1zM49 104h1v1h-1zM53 113h1v1h-1zM53 114h1v1h-1zM51 115h1v1h-1zM54 115h1v1h-1zM51 116h1v1h-1zM54 116h1v1h-1zM55 117h1v1h-1zM61 117h1v1h-1zM50 118h1v1h-1zM57 118h1v1h-1z" />
    <path fill="#bd8b5d" d="M44 100h1v1h-1zM46 101h1v1h-1zM49 102h1v1h-1zM50 105h1v1h-1zM48 120h1v1h-1zM52 120h1v1h-1zM56 120h3v1h-3zM60 120h1v1h-1zM47 121h1v1h-1zM49 121h1v1h-1zM65 121h1v1h-1z" />
    <path fill="#c98131" d="M49 103h1v1h-1zM54 114h1v1h-1zM53 115h1v1h-1zM47 116h1v1h-1zM51 117h1v1h-1zM62 117h1v1h-1zM51 118h1v1h-1zM56 118h1v1h-1zM66 118h1v1h-1zM50 119h1v1h-1zM55 119h3v1h-3z" />
    <path fill="#c6a57f" d="M47 100h2v1h-2zM49 101h1v1h-1zM50 104h1v1h-1zM54 112h1v1h-1zM56 114h1v1h-1zM64 116h1v1h-1zM74 119h1v1h-1zM50 121h1v1h-1z" />
    <path fill="#b67c4e" d="M47 101h1v1h-1zM48 116h1v1h-1zM66 116h1v1h-1zM53 120h1v1h-1zM59 120h1v1h-1zM48 121h1v1h-1zM66 121h2v1h-2z" />
    <path fill="#c1762f" d="M48 102h1v1h-1zM53 116h1v1h-1zM54 117h1v1h-1zM63 117h4v1h-4zM54 118h2v1h-2zM51 119h1v1h-1zM54 119h1v1h-1z" />
    <path fill="#d7c1a7" d="M43 99h2v1h-2zM51 99h7v1h-7zM45 104h1v1h-1zM46 106h1v1h-1zM52 108h1v1h-1zM48 118h1v1h-1z" />
    <path fill="#c39773" d="M47 117h1v1h-1zM72 119h2v1h-2zM51 120h1v1h-1zM54 120h2v1h-2zM64 121h1v1h-1z" />
    <path fill="#decbb4" d="M42 99h1v1h-1zM55 100h1v1h-1zM48 117h1v1h-1zM69 121h1v1h-1z" />
    <path fill="#ab621e" d="M48 101h1v1h-1zM52 116h1v1h-1zM53 117h1v1h-1zM53 118h1v1h-1z" />
    <path fill="#d99f8d" d="M67 119h1v1h-1zM47 120h1v1h-1zM68 120h1v1h-1z" />
    <path fill="#b76d21" d="M52 115h1v1h-1zM52 119h2v1h-2z" />
    <path fill="#a3581f" d="M52 117h1v1h-1zM52 118h1v1h-1z" />
    <path fill="#e5d6c4" d="M47 118h1v1h-1z" />
    <path fill="#d3867c" d="M67 120h1v1h-1z" />
  </>
);
const RIGHT_LEG = (
  <>
    <path fill="#c98a32" d="M62 99h8v1h-8zM63 100h7v1h-7zM64 101h7v1h-7zM65 102h6v1h-6zM66 103h6v1h-6zM67 104h6v1h-6zM67 105h7v1h-7zM68 106h7v1h-7zM69 107h6v1h-6zM69 108h7v1h-7zM70 109h7v1h-7zM70 110h8v1h-8zM70 111h9v1h-9zM70 112h9v1h-9zM68 113h14v1h-14zM66 114h27v1h-27zM66 115h28v1h-28zM68 116h25v1h-25zM68 117h27v1h-27zM68 118h27v1h-27zM89 119h1v1h-1zM91 119h2v1h-2z" />
    <path fill="#ab621e" d="M64 99h1v1h-1zM65 100h1v1h-1zM66 101h1v1h-1zM67 102h2v1h-2zM67 103h3v1h-3zM68 104h3v1h-3zM69 105h2v1h-2zM69 106h3v1h-3zM70 107h3v1h-3zM70 108h1v1h-1zM72 108h1v1h-1zM73 109h1v1h-1zM71 110h3v1h-3zM74 111h1v1h-1zM70 112h1v1h-1zM74 112h1v1h-1zM69 113h1v1h-1zM72 113h1v1h-1zM76 113h1v1h-1zM77 114h1v1h-1zM66 115h1v1h-1zM78 115h1v1h-1zM75 116h1v1h-1zM80 116h1v1h-1zM80 117h1v1h-1z" />
    <path fill="#b76d21" d="M68 100h1v1h-1zM65 101h1v1h-1zM68 101h1v1h-1zM66 102h1v1h-1zM69 102h1v1h-1zM68 105h1v1h-1zM71 105h1v1h-1zM72 106h1v1h-1zM73 108h1v1h-1zM74 110h1v1h-1zM73 111h1v1h-1zM73 112h1v1h-1zM73 113h1v1h-1zM78 114h1v1h-1zM79 115h2v1h-2zM81 116h1v1h-1zM75 117h1v1h-1zM81 117h3v1h-3z" />
    <path fill="#a3581f" d="M65 99h1v1h-1zM66 100h2v1h-2zM67 101h1v1h-1zM71 108h1v1h-1zM71 109h2v1h-2zM71 111h2v1h-2zM71 112h2v1h-2zM70 113h2v1h-2zM75 113h1v1h-1zM68 114h1v1h-1zM75 114h1v1h-1zM75 115h1v1h-1zM78 116h2v1h-2zM76 117h4v1h-4z" />
    <path fill="#d1b99b" d="M70 101h1v1h-1zM69 108h1v1h-1zM76 109h1v1h-1zM70 110h1v1h-1zM77 110h1v1h-1zM80 113h1v1h-1zM92 114h1v1h-1zM91 115h1v1h-1zM93 115h1v1h-1zM68 116h1v1h-1zM92 116h1v1h-1zM71 117h1v1h-1zM94 117h1v1h-1zM93 118h2v1h-2z" />
    <path fill="#d1a05b" d="M69 100h1v1h-1zM70 102h1v1h-1zM71 103h1v1h-1zM74 107h1v1h-1zM75 109h1v1h-1zM76 110h1v1h-1zM77 111h1v1h-1zM78 112h1v1h-1zM79 113h1v1h-1zM84 114h1v1h-1zM86 114h1v1h-1zM72 116h1v1h-1z" />
    <path fill="#c98131" d="M70 103h1v1h-1zM71 104h1v1h-1zM73 107h1v1h-1zM74 108h1v1h-1zM75 110h1v1h-1zM76 112h1v1h-1zM73 114h1v1h-1zM79 114h1v1h-1zM72 115h2v1h-2zM89 115h2v1h-2zM84 116h3v1h-3zM88 117h4v1h-4z" />
    <path fill="#c1762f" d="M64 100h1v1h-1zM74 109h1v1h-1zM75 111h1v1h-1zM75 112h1v1h-1zM74 113h1v1h-1zM77 113h1v1h-1zM72 114h1v1h-1zM81 115h1v1h-1zM82 116h2v1h-2zM84 117h4v1h-4zM88 118h4v1h-4z" />
    <path fill="#c39773" d="M65 102h1v1h-1zM68 106h1v1h-1zM68 113h1v1h-1zM66 114h1v1h-1zM72 117h1v1h-1zM93 117h1v1h-1zM73 118h4v1h-4zM78 118h2v1h-2zM81 118h2v1h-2z" />
    <path fill="#b67c4e" d="M63 99h1v1h-1zM66 99h1v1h-1zM67 104h1v1h-1zM69 107h1v1h-1zM70 109h1v1h-1zM68 117h1v1h-1zM84 118h4v1h-4zM92 118h1v1h-1z" />
    <path fill="#d08c30" d="M69 101h1v1h-1zM72 105h1v1h-1zM77 112h1v1h-1zM78 113h1v1h-1zM80 114h1v1h-1zM82 115h2v1h-2zM88 115h1v1h-1zM87 116h2v1h-2z" />
    <path fill="#d1914a" d="M73 106h1v1h-1zM83 114h1v1h-1zM85 114h1v1h-1zM87 114h4v1h-4zM86 115h2v1h-2zM74 116h1v1h-1zM89 116h1v1h-1zM73 117h2v1h-2z" />
    <path fill="#bd8b5d" d="M67 99h2v1h-2zM66 103h1v1h-1zM92 117h1v1h-1zM68 118h1v1h-1zM72 118h1v1h-1zM80 118h1v1h-1zM83 118h1v1h-1z" />
    <path fill="#d8993f" d="M76 111h1v1h-1zM74 114h1v1h-1zM81 114h1v1h-1zM74 115h1v1h-1zM84 115h2v1h-2zM73 116h1v1h-1zM90 116h1v1h-1z" />
    <path fill="#d7c1a7" d="M62 99h1v1h-1zM69 99h1v1h-1zM73 105h1v1h-1zM70 115h1v1h-1zM70 117h1v1h-1zM89 119h1v1h-1z" />
    <path fill="#c6a57f" d="M63 100h1v1h-1zM64 101h1v1h-1zM72 104h1v1h-1zM91 114h1v1h-1zM77 118h1v1h-1zM91 119h2v1h-2z" />
    <path fill="#cdae8b" d="M67 105h1v1h-1zM75 108h1v1h-1zM70 111h1v1h-1zM69 117h1v1h-1zM70 118h2v1h-2z" />
    <path fill="#974b1b" d="M69 114h2v1h-2zM76 114h1v1h-1zM67 115h2v1h-2zM77 115h1v1h-1zM76 116h2v1h-2z" />
    <path fill="#decbb4" d="M78 111h1v1h-1zM81 113h1v1h-1zM71 115h1v1h-1zM92 115h1v1h-1z" />
    <path fill="#9f6642" d="M67 114h1v1h-1zM71 114h1v1h-1zM69 115h1v1h-1z" />
    <path fill="#e5d6c4" d="M74 106h1v1h-1zM69 116h3v1h-3z" />
    <path fill="#d99f8d" d="M91 116h1v1h-1zM69 118h1v1h-1z" />
    <path fill="#dea44f" d="M82 114h1v1h-1z" />
    <path fill="#87362b" d="M76 115h1v1h-1z" />
  </>
);
const TAIL = (
  <>
    <path fill="#f0e4d2" d="M22 47h2v1h-2zM22 48h2v1h-2zM21 49h3v1h-3zM21 50h3v1h-3zM21 51h3v1h-3zM20 52h4v1h-4zM20 53h4v1h-4zM17 54h7v1h-7zM14 55h10v1h-10zM12 56h12v1h-12zM11 57h13v1h-13zM10 58h14v1h-14zM9 59h15v1h-15zM9 60h15v1h-15zM8 61h16v1h-16zM7 62h17v1h-17zM7 63h17v1h-17zM7 64h17v1h-17zM8 65h16v1h-16zM9 66h15v1h-15zM10 67h14v1h-14zM10 68h14v1h-14zM10 69h14v1h-14zM11 70h13v1h-13zM11 71h13v1h-13zM11 72h13v1h-13zM18 73h6v1h-6zM18 74h6v1h-6zM19 75h5v1h-5z" />
    <path fill="#e5d6c4" d="M22 47h2v1h-2zM22 48h2v1h-2zM22 49h2v1h-2zM22 50h2v1h-2zM21 51h3v1h-3zM21 52h3v1h-3zM21 53h3v1h-3zM21 54h3v1h-3zM15 55h2v1h-2zM19 55h5v1h-5zM13 56h11v1h-11zM12 57h12v1h-12zM11 58h13v1h-13zM10 59h14v1h-14zM9 60h2v1h-2zM15 60h9v1h-9zM9 61h2v1h-2zM18 61h6v1h-6zM8 62h2v1h-2zM14 62h1v1h-1zM16 62h8v1h-8zM8 63h3v1h-3zM12 63h12v1h-12zM9 64h2v1h-2zM12 64h2v1h-2zM15 64h1v1h-1zM18 64h6v1h-6zM9 65h2v1h-2zM19 65h5v1h-5zM9 66h1v1h-1zM19 66h5v1h-5zM11 67h1v1h-1zM15 67h2v1h-2zM19 67h5v1h-5zM11 68h1v1h-1zM18 68h6v1h-6zM11 69h1v1h-1zM16 69h3v1h-3zM20 69h4v1h-4zM12 70h1v1h-1zM14 70h2v1h-2zM20 70h4v1h-4zM12 71h2v1h-2zM19 71h5v1h-5zM14 72h2v1h-2zM17 72h7v1h-7zM19 73h5v1h-5zM19 74h1v1h-1zM21 74h3v1h-3zM21 75h3v1h-3z" />
    <path fill="#ede3d6" d="M21 49h1v1h-1zM21 50h1v1h-1zM20 52h1v1h-1zM20 53h1v1h-1zM17 54h4v1h-4zM14 55h1v1h-1zM17 55h2v1h-2zM12 56h1v1h-1zM11 57h1v1h-1zM10 58h1v1h-1zM9 59h1v1h-1zM8 61h1v1h-1zM7 62h1v1h-1zM7 63h1v1h-1zM7 64h2v1h-2zM8 65h1v1h-1zM10 67h1v1h-1zM10 68h1v1h-1zM10 69h1v1h-1zM11 70h1v1h-1zM11 71h1v1h-1zM11 72h3v1h-3zM16 72h1v1h-1zM18 73h1v1h-1zM18 74h1v1h-1zM20 74h1v1h-1zM19 75h2v1h-2z" />
    <path fill="#decbb4" d="M11 60h4v1h-4zM11 61h7v1h-7zM10 62h4v1h-4zM15 62h1v1h-1zM11 63h1v1h-1zM11 64h1v1h-1zM14 64h1v1h-1zM16 64h2v1h-2zM11 65h2v1h-2zM16 65h3v1h-3zM10 66h1v1h-1zM13 66h6v1h-6zM12 67h3v1h-3zM17 67h2v1h-2zM12 68h3v1h-3zM17 68h1v1h-1zM12 69h2v1h-2zM19 69h1v1h-1zM13 70h1v1h-1zM16 70h2v1h-2zM19 70h1v1h-1zM14 71h5v1h-5z" />
    <path fill="#d7c1a7" d="M13 65h3v1h-3zM11 66h2v1h-2zM15 68h2v1h-2zM14 69h2v1h-2zM18 70h1v1h-1z" />
  </>
);
const BODY = (
  <>
    <path fill="#f0e4d2" d="M42 32h9v1h-9zM36 33h18v1h-18zM32 34h24v1h-24zM31 35h28v1h-28zM62 35h11v1h-11zM29 36h47v1h-47zM28 37h51v1h-51zM27 38h55v1h-55zM26 39h59v1h-59zM25 40h79v1h-79zM24 41h80v1h-80zM24 42h80v1h-80zM23 43h81v1h-81zM23 44h81v1h-81zM22 45h82v1h-82zM22 46h82v1h-82zM24 47h80v1h-80zM24 48h80v1h-80zM24 49h80v1h-80zM24 50h80v1h-80zM24 51h80v1h-80zM24 52h80v1h-80zM24 53h80v1h-80zM24 54h80v1h-80zM24 55h80v1h-80zM24 56h79v1h-79zM24 57h79v1h-79zM24 58h79v1h-79zM24 59h79v1h-79zM24 60h79v1h-79zM24 61h79v1h-79zM24 62h79v1h-79zM24 63h78v1h-78zM24 64h78v1h-78zM24 65h78v1h-78zM24 66h78v1h-78zM24 67h77v1h-77zM24 68h77v1h-77zM24 69h77v1h-77zM24 70h77v1h-77zM24 71h76v1h-76zM24 72h76v1h-76zM24 73h76v1h-76zM24 74h75v1h-75zM24 75h75v1h-75zM24 76h74v1h-74zM24 77h74v1h-74zM24 78h73v1h-73zM24 79h72v1h-72zM24 80h71v1h-71zM24 81h70v1h-70zM25 82h68v1h-68zM25 83h67v1h-67zM25 84h66v1h-66zM25 85h65v1h-65zM26 86h62v1h-62zM26 87h61v1h-61zM27 88h59v1h-59zM28 89h56v1h-56zM29 90h53v1h-53zM29 91h52v1h-52zM30 92h50v1h-50zM32 93h47v1h-47zM33 94h45v1h-45zM34 95h43v1h-43zM36 96h40v1h-40zM37 97h39v1h-39zM39 98h35v1h-35zM58 99h4v1h-4zM60 100h3v1h-3z" />
    <path fill="#decbb4" d="M80 38h2v1h-2zM79 39h5v1h-5zM78 40h5v1h-5zM100 40h3v1h-3zM75 41h6v1h-6zM99 41h4v1h-4zM73 42h5v1h-5zM79 42h1v1h-1zM99 42h3v1h-3zM71 43h3v1h-3zM75 43h1v1h-1zM99 43h4v1h-4zM37 44h1v1h-1zM70 44h5v1h-5zM98 44h3v1h-3zM102 44h1v1h-1zM36 45h1v1h-1zM68 45h5v1h-5zM98 45h1v1h-1zM100 45h1v1h-1zM102 45h1v1h-1zM35 46h1v1h-1zM67 46h5v1h-5zM98 46h5v1h-5zM32 47h3v1h-3zM61 47h2v1h-2zM65 47h5v1h-5zM88 47h1v1h-1zM98 47h5v1h-5zM31 48h3v1h-3zM60 48h9v1h-9zM71 48h4v1h-4zM83 48h9v1h-9zM94 48h1v1h-1zM99 48h4v1h-4zM30 49h2v1h-2zM57 49h11v1h-11zM69 49h1v1h-1zM75 49h1v1h-1zM78 49h1v1h-1zM80 49h1v1h-1zM86 49h6v1h-6zM94 49h1v1h-1zM99 49h4v1h-4zM29 50h4v1h-4zM56 50h2v1h-2zM59 50h1v1h-1zM61 50h2v1h-2zM67 50h1v1h-1zM84 50h8v1h-8zM100 50h3v1h-3zM28 51h2v1h-2zM31 51h1v1h-1zM58 51h3v1h-3zM66 51h1v1h-1zM83 51h4v1h-4zM89 51h2v1h-2zM99 51h4v1h-4zM27 52h2v1h-2zM30 52h1v1h-1zM57 52h2v1h-2zM62 52h3v1h-3zM82 52h4v1h-4zM99 52h4v1h-4zM26 53h3v1h-3zM54 53h4v1h-4zM61 53h1v1h-1zM76 53h1v1h-1zM79 53h6v1h-6zM99 53h4v1h-4zM26 54h2v1h-2zM42 54h1v1h-1zM52 54h5v1h-5zM59 54h2v1h-2zM76 54h1v1h-1zM78 54h4v1h-4zM100 54h3v1h-3zM26 55h3v1h-3zM42 55h1v1h-1zM52 55h5v1h-5zM58 55h2v1h-2zM74 55h7v1h-7zM98 55h1v1h-1zM100 55h2v1h-2zM25 56h3v1h-3zM42 56h1v1h-1zM52 56h4v1h-4zM57 56h3v1h-3zM68 56h11v1h-11zM96 56h3v1h-3zM100 56h2v1h-2zM24 57h4v1h-4zM49 57h6v1h-6zM58 57h1v1h-1zM65 57h12v1h-12zM96 57h1v1h-1zM98 57h1v1h-1zM100 57h2v1h-2zM24 58h2v1h-2zM46 58h6v1h-6zM58 58h1v1h-1zM65 58h12v1h-12zM96 58h3v1h-3zM100 58h2v1h-2zM24 59h3v1h-3zM30 59h1v1h-1zM40 59h1v1h-1zM44 59h1v1h-1zM47 59h5v1h-5zM63 59h1v1h-1zM65 59h7v1h-7zM78 59h1v1h-1zM96 59h3v1h-3zM100 59h1v1h-1zM24 60h3v1h-3zM29 60h1v1h-1zM43 60h1v1h-1zM47 60h2v1h-2zM65 60h7v1h-7zM96 60h5v1h-5zM28 61h1v1h-1zM37 61h1v1h-1zM42 61h2v1h-2zM46 61h2v1h-2zM56 61h1v1h-1zM65 61h7v1h-7zM97 61h1v1h-1zM99 61h1v1h-1zM28 62h1v1h-1zM41 62h3v1h-3zM45 62h3v1h-3zM55 62h1v1h-1zM63 62h6v1h-6zM70 62h1v1h-1zM97 62h3v1h-3zM28 63h2v1h-2zM38 63h5v1h-5zM45 63h3v1h-3zM54 63h1v1h-1zM63 63h5v1h-5zM97 63h4v1h-4zM26 64h3v1h-3zM32 64h3v1h-3zM39 64h4v1h-4zM44 64h2v1h-2zM53 64h1v1h-1zM62 64h4v1h-4zM97 64h3v1h-3zM29 65h3v1h-3zM40 65h1v1h-1zM42 65h1v1h-1zM44 65h1v1h-1zM52 65h3v1h-3zM62 65h4v1h-4zM95 65h4v1h-4zM41 66h4v1h-4zM51 66h2v1h-2zM54 66h1v1h-1zM61 66h4v1h-4zM95 66h4v1h-4zM31 67h10v1h-10zM45 67h6v1h-6zM54 67h1v1h-1zM61 67h4v1h-4zM95 67h4v1h-4zM36 68h6v1h-6zM44 68h1v1h-1zM46 68h3v1h-3zM60 68h5v1h-5zM92 68h1v1h-1zM95 68h4v1h-4zM38 69h3v1h-3zM54 69h2v1h-2zM60 69h5v1h-5zM91 69h2v1h-2zM94 69h5v1h-5zM42 70h2v1h-2zM53 70h1v1h-1zM60 70h5v1h-5zM91 70h2v1h-2zM94 70h4v1h-4zM42 71h3v1h-3zM50 71h3v1h-3zM60 71h5v1h-5zM91 71h7v1h-7zM43 72h8v1h-8zM60 72h5v1h-5zM90 72h8v1h-8zM42 73h8v1h-8zM59 73h6v1h-6zM89 73h8v1h-8zM42 74h8v1h-8zM60 74h5v1h-5zM88 74h9v1h-9zM42 75h3v1h-3zM46 75h5v1h-5zM60 75h5v1h-5zM88 75h9v1h-9zM41 76h3v1h-3zM46 76h6v1h-6zM56 76h8v1h-8zM88 76h9v1h-9zM41 77h2v1h-2zM44 77h8v1h-8zM56 77h8v1h-8zM88 77h3v1h-3zM93 77h3v1h-3zM40 78h22v1h-22zM87 78h4v1h-4zM92 78h4v1h-4zM39 79h23v1h-23zM87 79h8v1h-8zM39 80h3v1h-3zM44 80h3v1h-3zM50 80h5v1h-5zM60 80h2v1h-2zM86 80h8v1h-8zM38 81h4v1h-4zM44 81h2v1h-2zM86 81h7v1h-7zM37 82h4v1h-4zM86 82h6v1h-6zM37 83h4v1h-4zM86 83h6v1h-6zM36 84h6v1h-6zM84 84h6v1h-6zM36 85h1v1h-1zM38 85h4v1h-4zM84 85h3v1h-3zM88 85h1v1h-1zM36 86h1v1h-1zM38 86h4v1h-4zM83 86h1v1h-1zM86 86h1v1h-1zM35 87h2v1h-2zM38 87h4v1h-4zM81 87h2v1h-2zM85 87h1v1h-1zM38 88h4v1h-4zM81 88h1v1h-1zM38 89h4v1h-4zM38 90h4v1h-4zM38 91h4v1h-4zM38 92h4v1h-4zM38 93h4v1h-4zM37 94h5v1h-5zM38 95h4v1h-4zM75 95h1v1h-1zM38 96h4v1h-4zM74 96h1v1h-1zM39 97h3v1h-3zM72 97h2v1h-2zM41 98h2v1h-2z" />
    <path fill="#d7c1a7" d="M84 39h1v1h-1zM83 40h3v1h-3zM98 40h2v1h-2zM81 41h5v1h-5zM97 41h2v1h-2zM78 42h1v1h-1zM80 42h5v1h-5zM96 42h3v1h-3zM74 43h1v1h-1zM76 43h5v1h-5zM82 43h2v1h-2zM96 43h3v1h-3zM75 44h5v1h-5zM94 44h4v1h-4zM101 44h1v1h-1zM73 45h4v1h-4zM94 45h4v1h-4zM99 45h1v1h-1zM101 45h1v1h-1zM72 46h2v1h-2zM91 46h1v1h-1zM94 46h4v1h-4zM70 47h3v1h-3zM77 47h2v1h-2zM87 47h1v1h-1zM89 47h9v1h-9zM69 48h2v1h-2zM75 48h4v1h-4zM82 48h1v1h-1zM92 48h2v1h-2zM95 48h4v1h-4zM32 49h1v1h-1zM68 49h1v1h-1zM79 49h1v1h-1zM92 49h2v1h-2zM95 49h4v1h-4zM63 50h4v1h-4zM92 50h8v1h-8zM30 51h1v1h-1zM61 51h5v1h-5zM87 51h2v1h-2zM91 51h8v1h-8zM29 52h1v1h-1zM59 52h3v1h-3zM86 52h13v1h-13zM29 53h1v1h-1zM58 53h3v1h-3zM85 53h14v1h-14zM28 54h1v1h-1zM57 54h2v1h-2zM82 54h6v1h-6zM92 54h8v1h-8zM57 55h1v1h-1zM81 55h3v1h-3zM86 55h2v1h-2zM91 55h1v1h-1zM93 55h5v1h-5zM99 55h1v1h-1zM56 56h1v1h-1zM79 56h7v1h-7zM92 56h1v1h-1zM94 56h2v1h-2zM99 56h1v1h-1zM55 57h3v1h-3zM77 57h3v1h-3zM81 57h3v1h-3zM92 57h1v1h-1zM94 57h2v1h-2zM97 57h1v1h-1zM99 57h1v1h-1zM26 58h1v1h-1zM52 58h4v1h-4zM57 58h1v1h-1zM77 58h7v1h-7zM91 58h5v1h-5zM99 58h1v1h-1zM52 59h3v1h-3zM72 59h6v1h-6zM79 59h4v1h-4zM91 59h2v1h-2zM94 59h2v1h-2zM99 59h1v1h-1zM49 60h5v1h-5zM55 60h2v1h-2zM72 60h8v1h-8zM92 60h1v1h-1zM95 60h1v1h-1zM48 61h6v1h-6zM55 61h1v1h-1zM72 61h8v1h-8zM91 61h3v1h-3zM95 61h2v1h-2zM98 61h1v1h-1zM27 62h1v1h-1zM48 62h5v1h-5zM69 62h1v1h-1zM71 62h8v1h-8zM82 62h1v1h-1zM91 62h3v1h-3zM95 62h2v1h-2zM27 63h1v1h-1zM48 63h2v1h-2zM68 63h8v1h-8zM77 63h1v1h-1zM81 63h2v1h-2zM91 63h6v1h-6zM46 64h4v1h-4zM52 64h1v1h-1zM66 64h8v1h-8zM82 64h1v1h-1zM90 64h7v1h-7zM41 65h1v1h-1zM45 65h2v1h-2zM48 65h1v1h-1zM51 65h1v1h-1zM66 65h8v1h-8zM90 65h5v1h-5zM45 66h1v1h-1zM47 66h1v1h-1zM50 66h1v1h-1zM53 66h1v1h-1zM65 66h6v1h-6zM89 66h6v1h-6zM41 67h4v1h-4zM51 67h1v1h-1zM65 67h3v1h-3zM69 67h1v1h-1zM89 67h6v1h-6zM42 68h2v1h-2zM49 68h1v1h-1zM54 68h1v1h-1zM65 68h3v1h-3zM88 68h4v1h-4zM93 68h2v1h-2zM41 69h1v1h-1zM65 69h2v1h-2zM87 69h4v1h-4zM93 69h1v1h-1zM44 70h1v1h-1zM52 70h1v1h-1zM65 70h4v1h-4zM87 70h4v1h-4zM93 70h1v1h-1zM45 71h5v1h-5zM65 71h4v1h-4zM87 71h4v1h-4zM65 72h5v1h-5zM87 72h3v1h-3zM65 73h5v1h-5zM87 73h2v1h-2zM65 74h4v1h-4zM86 74h2v1h-2zM45 75h1v1h-1zM65 75h4v1h-4zM84 75h4v1h-4zM44 76h2v1h-2zM64 76h6v1h-6zM83 76h5v1h-5zM43 77h1v1h-1zM64 77h6v1h-6zM83 77h5v1h-5zM91 77h2v1h-2zM62 78h9v1h-9zM83 78h4v1h-4zM91 78h1v1h-1zM62 79h12v1h-12zM77 79h1v1h-1zM81 79h6v1h-6zM42 80h2v1h-2zM47 80h3v1h-3zM55 80h5v1h-5zM62 80h5v1h-5zM68 80h7v1h-7zM78 80h8v1h-8zM42 81h2v1h-2zM46 81h31v1h-31zM79 81h7v1h-7zM41 82h45v1h-45zM41 83h9v1h-9zM52 83h34v1h-34zM42 84h2v1h-2zM45 84h4v1h-4zM54 84h5v1h-5zM60 84h1v1h-1zM63 84h4v1h-4zM68 84h16v1h-16zM42 85h2v1h-2zM46 85h3v1h-3zM54 85h3v1h-3zM64 85h3v1h-3zM71 85h13v1h-13zM87 85h1v1h-1zM42 86h2v1h-2zM46 86h4v1h-4zM71 86h12v1h-12zM84 86h2v1h-2zM42 87h2v1h-2zM47 87h1v1h-1zM68 87h13v1h-13zM83 87h2v1h-2zM42 88h2v1h-2zM46 88h2v1h-2zM71 88h2v1h-2zM75 88h6v1h-6zM82 88h2v1h-2zM42 89h6v1h-6zM69 89h1v1h-1zM71 89h1v1h-1zM79 89h3v1h-3zM42 90h7v1h-7zM79 90h2v1h-2zM42 91h7v1h-7zM79 91h1v1h-1zM42 92h8v1h-8zM78 92h1v1h-1zM42 93h7v1h-7zM77 93h1v1h-1zM42 94h6v1h-6zM76 94h1v1h-1zM42 95h3v1h-3zM46 95h3v1h-3zM42 96h2v1h-2zM47 96h1v1h-1zM52 96h1v1h-1zM73 96h1v1h-1zM42 97h2v1h-2zM47 97h1v1h-1zM52 97h1v1h-1zM43 98h1v1h-1zM70 98h1v1h-1zM60 99h2v1h-2zM60 100h2v1h-2z" />
    <path fill="#e5d6c4" d="M73 36h3v1h-3zM70 37h2v1h-2zM74 37h5v1h-5zM46 38h1v1h-1zM69 38h2v1h-2zM72 38h8v1h-8zM43 39h2v1h-2zM67 39h2v1h-2zM71 39h8v1h-8zM41 40h4v1h-4zM67 40h11v1h-11zM39 41h4v1h-4zM66 41h9v1h-9zM38 42h4v1h-4zM66 42h7v1h-7zM102 42h1v1h-1zM34 43h7v1h-7zM67 43h4v1h-4zM25 44h1v1h-1zM33 44h4v1h-4zM38 44h1v1h-1zM46 44h1v1h-1zM65 44h5v1h-5zM103 44h1v1h-1zM31 45h5v1h-5zM37 45h1v1h-1zM52 45h1v1h-1zM58 45h10v1h-10zM24 46h1v1h-1zM30 46h5v1h-5zM36 46h1v1h-1zM57 46h10v1h-10zM24 47h4v1h-4zM29 47h3v1h-3zM35 47h1v1h-1zM56 47h5v1h-5zM63 47h2v1h-2zM24 48h7v1h-7zM34 48h2v1h-2zM47 48h1v1h-1zM54 48h6v1h-6zM103 48h1v1h-1zM24 49h6v1h-6zM33 49h3v1h-3zM44 49h1v1h-1zM47 49h4v1h-4zM53 49h4v1h-4zM70 49h5v1h-5zM76 49h2v1h-2zM81 49h5v1h-5zM24 50h5v1h-5zM33 50h1v1h-1zM43 50h7v1h-7zM51 50h5v1h-5zM58 50h1v1h-1zM60 50h1v1h-1zM68 50h16v1h-16zM24 51h4v1h-4zM32 51h1v1h-1zM37 51h2v1h-2zM41 51h3v1h-3zM45 51h13v1h-13zM67 51h16v1h-16zM24 52h3v1h-3zM31 52h2v1h-2zM34 52h1v1h-1zM36 52h21v1h-21zM65 52h4v1h-4zM70 52h12v1h-12zM24 53h2v1h-2zM32 53h22v1h-22zM62 53h14v1h-14zM77 53h2v1h-2zM24 54h2v1h-2zM29 54h2v1h-2zM33 54h9v1h-9zM43 54h9v1h-9zM61 54h15v1h-15zM77 54h1v1h-1zM24 55h2v1h-2zM29 55h1v1h-1zM32 55h10v1h-10zM43 55h9v1h-9zM60 55h14v1h-14zM102 55h1v1h-1zM24 56h1v1h-1zM28 56h14v1h-14zM43 56h9v1h-9zM60 56h8v1h-8zM102 56h1v1h-1zM28 57h21v1h-21zM59 57h6v1h-6zM102 57h1v1h-1zM27 58h7v1h-7zM35 58h11v1h-11zM59 58h6v1h-6zM102 58h1v1h-1zM27 59h3v1h-3zM31 59h1v1h-1zM33 59h7v1h-7zM41 59h3v1h-3zM45 59h2v1h-2zM57 59h6v1h-6zM64 59h1v1h-1zM101 59h2v1h-2zM27 60h2v1h-2zM30 60h13v1h-13zM44 60h3v1h-3zM57 60h8v1h-8zM101 60h1v1h-1zM24 61h4v1h-4zM29 61h8v1h-8zM38 61h4v1h-4zM44 61h2v1h-2zM57 61h8v1h-8zM100 61h2v1h-2zM24 62h3v1h-3zM29 62h12v1h-12zM44 62h1v1h-1zM56 62h7v1h-7zM100 62h2v1h-2zM24 63h3v1h-3zM30 63h8v1h-8zM43 63h2v1h-2zM55 63h8v1h-8zM101 63h1v1h-1zM24 64h2v1h-2zM29 64h3v1h-3zM35 64h4v1h-4zM43 64h1v1h-1zM54 64h8v1h-8zM100 64h2v1h-2zM24 65h5v1h-5zM32 65h8v1h-8zM43 65h1v1h-1zM55 65h7v1h-7zM99 65h2v1h-2zM24 66h17v1h-17zM55 66h6v1h-6zM99 66h2v1h-2zM24 67h7v1h-7zM55 67h6v1h-6zM99 67h2v1h-2zM24 68h7v1h-7zM33 68h3v1h-3zM45 68h1v1h-1zM55 68h5v1h-5zM99 68h2v1h-2zM24 69h6v1h-6zM34 69h4v1h-4zM56 69h4v1h-4zM99 69h1v1h-1zM24 70h5v1h-5zM34 70h8v1h-8zM54 70h6v1h-6zM98 70h2v1h-2zM24 71h5v1h-5zM32 71h10v1h-10zM53 71h7v1h-7zM98 71h2v1h-2zM24 72h4v1h-4zM32 72h11v1h-11zM51 72h9v1h-9zM98 72h2v1h-2zM24 73h3v1h-3zM32 73h10v1h-10zM50 73h9v1h-9zM97 73h2v1h-2zM24 74h3v1h-3zM32 74h10v1h-10zM50 74h10v1h-10zM97 74h2v1h-2zM24 75h3v1h-3zM30 75h1v1h-1zM32 75h10v1h-10zM51 75h9v1h-9zM97 75h1v1h-1zM25 76h2v1h-2zM29 76h2v1h-2zM32 76h9v1h-9zM52 76h4v1h-4zM97 76h1v1h-1zM26 77h1v1h-1zM28 77h3v1h-3zM32 77h2v1h-2zM35 77h6v1h-6zM52 77h4v1h-4zM96 77h1v1h-1zM26 78h1v1h-1zM28 78h3v1h-3zM34 78h6v1h-6zM27 79h1v1h-1zM29 79h2v1h-2zM33 79h6v1h-6zM95 79h1v1h-1zM27 80h5v1h-5zM33 80h6v1h-6zM94 80h1v1h-1zM26 81h12v1h-12zM93 81h1v1h-1zM26 82h11v1h-11zM92 82h1v1h-1zM27 83h10v1h-10zM27 84h9v1h-9zM90 84h1v1h-1zM28 85h8v1h-8zM37 85h1v1h-1zM28 86h8v1h-8zM37 86h1v1h-1zM87 86h1v1h-1zM28 87h7v1h-7zM37 87h1v1h-1zM28 88h10v1h-10zM84 88h1v1h-1zM30 89h8v1h-8zM82 89h1v1h-1zM30 90h8v1h-8zM81 90h1v1h-1zM31 91h7v1h-7zM32 92h6v1h-6zM33 93h5v1h-5zM78 93h1v1h-1zM34 94h3v1h-3zM77 94h1v1h-1zM35 95h3v1h-3zM36 96h2v1h-2zM75 96h1v1h-1zM38 97h1v1h-1zM40 98h1v1h-1zM71 98h1v1h-1z" />
    <path fill="#d1b99b" d="M86 40h8v1h-8zM95 40h3v1h-3zM87 41h1v1h-1zM89 41h2v1h-2zM92 41h2v1h-2zM95 41h2v1h-2zM85 42h1v1h-1zM89 42h1v1h-1zM92 42h4v1h-4zM81 43h1v1h-1zM84 43h1v1h-1zM87 43h1v1h-1zM89 43h1v1h-1zM92 43h4v1h-4zM80 44h4v1h-4zM89 44h1v1h-1zM93 44h1v1h-1zM77 45h7v1h-7zM88 45h2v1h-2zM91 45h3v1h-3zM74 46h7v1h-7zM88 46h3v1h-3zM92 46h2v1h-2zM73 47h4v1h-4zM79 47h2v1h-2zM84 47h3v1h-3zM79 48h1v1h-1zM81 48h1v1h-1zM88 54h4v1h-4zM84 55h2v1h-2zM88 55h3v1h-3zM92 55h1v1h-1zM86 56h6v1h-6zM93 56h1v1h-1zM80 57h1v1h-1zM84 57h8v1h-8zM93 57h1v1h-1zM56 58h1v1h-1zM84 58h7v1h-7zM55 59h2v1h-2zM83 59h8v1h-8zM93 59h1v1h-1zM54 60h1v1h-1zM80 60h12v1h-12zM93 60h2v1h-2zM54 61h1v1h-1zM80 61h11v1h-11zM94 61h1v1h-1zM53 62h2v1h-2zM79 62h3v1h-3zM83 62h8v1h-8zM94 62h1v1h-1zM50 63h4v1h-4zM76 63h1v1h-1zM78 63h3v1h-3zM83 63h8v1h-8zM50 64h1v1h-1zM74 64h8v1h-8zM83 64h7v1h-7zM47 65h1v1h-1zM49 65h1v1h-1zM74 65h16v1h-16zM46 66h1v1h-1zM48 66h2v1h-2zM71 66h18v1h-18zM68 67h1v1h-1zM70 67h19v1h-19zM68 68h4v1h-4zM73 68h15v1h-15zM42 69h1v1h-1zM67 69h5v1h-5zM75 69h2v1h-2zM79 69h8v1h-8zM45 70h1v1h-1zM50 70h2v1h-2zM69 70h4v1h-4zM76 70h2v1h-2zM79 70h8v1h-8zM69 71h4v1h-4zM75 71h3v1h-3zM79 71h8v1h-8zM70 72h8v1h-8zM80 72h7v1h-7zM70 73h8v1h-8zM80 73h7v1h-7zM69 74h17v1h-17zM69 75h15v1h-15zM70 76h13v1h-13zM70 77h13v1h-13zM71 78h12v1h-12zM74 79h3v1h-3zM78 79h3v1h-3zM67 80h1v1h-1zM75 80h3v1h-3zM77 81h2v1h-2zM50 83h2v1h-2zM44 84h1v1h-1zM49 84h5v1h-5zM59 84h1v1h-1zM61 84h2v1h-2zM67 84h1v1h-1zM44 85h2v1h-2zM49 85h5v1h-5zM57 85h7v1h-7zM67 85h4v1h-4zM44 86h2v1h-2zM50 86h21v1h-21zM44 87h3v1h-3zM48 87h20v1h-20zM44 88h2v1h-2zM48 88h23v1h-23zM73 88h2v1h-2zM48 89h7v1h-7zM64 89h5v1h-5zM70 89h1v1h-1zM72 89h7v1h-7zM49 90h5v1h-5zM66 90h8v1h-8zM78 90h1v1h-1zM49 91h4v1h-4zM73 91h2v1h-2zM50 92h3v1h-3zM49 93h5v1h-5zM48 94h5v1h-5zM75 94h1v1h-1zM45 95h1v1h-1zM49 95h5v1h-5zM73 95h2v1h-2zM44 96h3v1h-3zM48 96h4v1h-4zM53 96h2v1h-2zM72 96h1v1h-1zM44 97h3v1h-3zM48 97h4v1h-4zM53 97h2v1h-2zM71 97h1v1h-1zM44 98h19v1h-19zM58 99h2v1h-2z" />
    <path fill="#ede3d6" d="M42 32h9v1h-9zM36 33h18v1h-18zM32 34h24v1h-24zM31 35h28v1h-28zM62 35h11v1h-11zM29 36h44v1h-44zM28 37h42v1h-42zM72 37h2v1h-2zM27 38h19v1h-19zM47 38h22v1h-22zM71 38h1v1h-1zM26 39h17v1h-17zM45 39h22v1h-22zM69 39h2v1h-2zM25 40h16v1h-16zM45 40h22v1h-22zM103 40h1v1h-1zM24 41h15v1h-15zM43 41h23v1h-23zM103 41h1v1h-1zM24 42h14v1h-14zM42 42h24v1h-24zM103 42h1v1h-1zM23 43h11v1h-11zM41 43h26v1h-26zM103 43h1v1h-1zM23 44h2v1h-2zM26 44h7v1h-7zM39 44h7v1h-7zM47 44h18v1h-18zM22 45h9v1h-9zM38 45h14v1h-14zM53 45h5v1h-5zM103 45h1v1h-1zM22 46h2v1h-2zM25 46h5v1h-5zM37 46h20v1h-20zM103 46h1v1h-1zM28 47h1v1h-1zM36 47h20v1h-20zM103 47h1v1h-1zM36 48h11v1h-11zM48 48h6v1h-6zM36 49h8v1h-8zM45 49h2v1h-2zM51 49h2v1h-2zM103 49h1v1h-1zM34 50h9v1h-9zM50 50h1v1h-1zM103 50h1v1h-1zM33 51h4v1h-4zM39 51h2v1h-2zM44 51h1v1h-1zM103 51h1v1h-1zM33 52h1v1h-1zM35 52h1v1h-1zM69 52h1v1h-1zM103 52h1v1h-1zM30 53h2v1h-2zM103 53h1v1h-1zM31 54h2v1h-2zM103 54h1v1h-1zM30 55h2v1h-2zM103 55h1v1h-1zM34 58h1v1h-1zM32 59h1v1h-1zM102 60h1v1h-1zM102 61h1v1h-1zM102 62h1v1h-1zM101 65h1v1h-1zM101 66h1v1h-1zM31 68h2v1h-2zM30 69h4v1h-4zM100 69h1v1h-1zM29 70h5v1h-5zM100 70h1v1h-1zM29 71h3v1h-3zM28 72h4v1h-4zM27 73h5v1h-5zM99 73h1v1h-1zM27 74h5v1h-5zM27 75h3v1h-3zM31 75h1v1h-1zM98 75h1v1h-1zM24 76h1v1h-1zM27 76h2v1h-2zM31 76h1v1h-1zM24 77h2v1h-2zM27 77h1v1h-1zM31 77h1v1h-1zM34 77h1v1h-1zM97 77h1v1h-1zM24 78h2v1h-2zM27 78h1v1h-1zM31 78h3v1h-3zM96 78h1v1h-1zM24 79h3v1h-3zM28 79h1v1h-1zM31 79h2v1h-2zM24 80h3v1h-3zM32 80h1v1h-1zM24 81h2v1h-2zM25 82h1v1h-1zM25 83h2v1h-2zM25 84h2v1h-2zM25 85h3v1h-3zM89 85h1v1h-1zM26 86h2v1h-2zM26 87h2v1h-2zM86 87h1v1h-1zM27 88h1v1h-1zM85 88h1v1h-1zM28 89h2v1h-2zM83 89h1v1h-1zM29 90h1v1h-1zM29 91h2v1h-2zM80 91h1v1h-1zM30 92h2v1h-2zM79 92h1v1h-1zM32 93h1v1h-1zM33 94h1v1h-1zM34 95h1v1h-1zM76 95h1v1h-1zM37 97h1v1h-1zM74 97h2v1h-2zM39 98h1v1h-1zM72 98h2v1h-2zM62 100h1v1h-1z" />
    <path fill="#cdae8b" d="M94 40h1v1h-1zM86 41h1v1h-1zM88 41h1v1h-1zM91 41h1v1h-1zM94 41h1v1h-1zM86 42h3v1h-3zM90 42h2v1h-2zM85 43h1v1h-1zM88 43h1v1h-1zM90 43h2v1h-2zM84 44h1v1h-1zM87 44h2v1h-2zM90 44h3v1h-3zM84 45h1v1h-1zM87 45h1v1h-1zM90 45h1v1h-1zM81 46h3v1h-3zM87 46h1v1h-1zM81 47h3v1h-3zM80 48h1v1h-1zM51 64h1v1h-1zM50 65h1v1h-1zM52 67h2v1h-2zM50 68h1v1h-1zM72 68h1v1h-1zM43 69h1v1h-1zM53 69h1v1h-1zM72 69h3v1h-3zM77 69h2v1h-2zM46 70h2v1h-2zM49 70h1v1h-1zM73 70h3v1h-3zM78 70h1v1h-1zM73 71h2v1h-2zM78 71h1v1h-1zM78 72h2v1h-2zM78 73h2v1h-2zM55 89h9v1h-9zM54 90h1v1h-1zM57 90h9v1h-9zM74 90h4v1h-4zM53 91h2v1h-2zM58 91h15v1h-15zM75 91h2v1h-2zM78 91h1v1h-1zM53 92h2v1h-2zM60 92h12v1h-12zM77 92h1v1h-1zM54 93h2v1h-2zM58 93h1v1h-1zM62 93h10v1h-10zM75 93h2v1h-2zM53 94h2v1h-2zM56 94h4v1h-4zM64 94h11v1h-11zM54 95h7v1h-7zM64 95h9v1h-9zM55 96h17v1h-17zM55 97h10v1h-10zM66 97h3v1h-3zM70 97h1v1h-1zM63 98h1v1h-1zM69 98h1v1h-1z" />
    <path fill="#c6a57f" d="M86 43h1v1h-1zM85 44h2v1h-2zM84 46h1v1h-1zM86 46h1v1h-1zM53 68h1v1h-1zM44 69h3v1h-3zM52 69h1v1h-1zM48 70h1v1h-1zM55 90h2v1h-2zM55 91h3v1h-3zM77 91h1v1h-1zM55 92h5v1h-5zM72 92h4v1h-4zM56 93h2v1h-2zM59 93h3v1h-3zM72 93h3v1h-3zM55 94h1v1h-1zM60 94h4v1h-4zM61 95h3v1h-3zM65 97h1v1h-1zM69 97h1v1h-1zM65 98h4v1h-4z" />
    <path fill="#c39773" d="M85 45h2v1h-2zM85 46h1v1h-1zM51 68h2v1h-2zM47 69h5v1h-5zM64 98h1v1h-1z" />
    <path fill="#bd8b5d" d="M76 92h1v1h-1z" />
  </>
);
const HEAD = (
  <>
    <path fill="#f0e4d2" d="M103 2h3v1h-3zM102 3h7v1h-7zM101 4h8v1h-8zM100 5h10v1h-10zM100 6h11v1h-11zM100 7h11v1h-11zM100 8h12v1h-12zM98 9h14v1h-14zM95 10h18v1h-18zM93 11h20v1h-20zM91 12h22v1h-22zM89 13h24v1h-24zM88 14h26v1h-26zM87 15h27v1h-27zM86 16h28v1h-28zM85 17h30v1h-30zM84 18h31v1h-31zM83 19h33v1h-33zM82 20h35v1h-35zM81 21h36v1h-36zM81 22h36v1h-36zM80 23h37v1h-37zM79 24h32v1h-32zM79 25h33v1h-33zM78 26h33v1h-33zM77 27h33v1h-33zM76 28h33v1h-33zM75 29h33v1h-33zM75 30h30v1h-30zM74 31h30v1h-30zM73 32h31v1h-31zM71 33h32v1h-32zM69 34h34v1h-34zM73 35h30v1h-30zM76 36h28v1h-28zM79 37h25v1h-25zM82 38h22v1h-22zM85 39h19v1h-19z" />
    <path fill="#ede3d6" d="M103 2h2v1h-2zM104 3h1v1h-1zM106 3h2v1h-2zM106 4h1v1h-1zM110 6h1v1h-1zM110 7h1v1h-1zM100 8h1v1h-1zM98 9h4v1h-4zM95 10h4v1h-4zM93 11h4v1h-4zM91 12h4v1h-4zM89 13h4v1h-4zM88 14h4v1h-4zM87 15h4v1h-4zM86 16h4v1h-4zM85 17h3v1h-3zM114 17h1v1h-1zM84 18h3v1h-3zM83 19h3v1h-3zM115 19h1v1h-1zM82 20h2v1h-2zM116 20h1v1h-1zM81 21h2v1h-2zM116 21h1v1h-1zM81 22h2v1h-2zM116 22h1v1h-1zM80 23h2v1h-2zM111 23h2v1h-2zM116 23h1v1h-1zM79 24h2v1h-2zM79 25h1v1h-1zM111 25h1v1h-1zM78 26h2v1h-2zM77 27h2v1h-2zM76 28h3v1h-3zM75 29h3v1h-3zM75 30h3v1h-3zM104 30h1v1h-1zM74 31h4v1h-4zM73 32h3v1h-3zM103 32h1v1h-1zM71 33h3v1h-3zM69 34h7v1h-7zM73 35h2v1h-2zM103 36h1v1h-1zM103 37h1v1h-1zM103 38h1v1h-1zM103 39h1v1h-1z" />
    <path fill="#decbb4" d="M100 5h1v1h-1zM108 6h1v1h-1zM111 8h1v1h-1zM103 10h2v1h-2zM99 11h1v1h-1zM97 12h1v1h-1zM95 13h1v1h-1zM93 14h1v1h-1zM92 15h1v1h-1zM91 16h1v1h-1zM95 16h1v1h-1zM91 17h1v1h-1zM91 18h1v1h-1zM114 18h1v1h-1zM89 19h2v1h-2zM88 20h4v1h-4zM87 21h5v1h-5zM87 22h4v1h-4zM87 23h5v1h-5zM113 23h1v1h-1zM86 24h4v1h-4zM86 25h4v1h-4zM85 26h5v1h-5zM84 27h6v1h-6zM85 28h5v1h-5zM83 29h8v1h-8zM85 30h6v1h-6zM87 31h3v1h-3zM87 32h3v1h-3zM102 32h1v1h-1zM86 33h4v1h-4zM102 33h1v1h-1zM84 34h6v1h-6zM102 34h1v1h-1zM83 35h1v1h-1zM85 35h4v1h-4zM83 36h5v1h-5zM101 36h1v1h-1zM82 37h5v1h-5zM101 37h1v1h-1zM82 38h4v1h-4zM101 38h2v1h-2zM101 39h1v1h-1z" />
    <path fill="#e5d6c4" d="M106 5h1v1h-1zM109 5h1v1h-1zM100 7h1v1h-1zM102 9h1v1h-1zM111 9h1v1h-1zM99 10h4v1h-4zM97 11h2v1h-2zM95 12h2v1h-2zM93 13h2v1h-2zM92 14h1v1h-1zM91 15h1v1h-1zM90 16h1v1h-1zM94 16h1v1h-1zM88 17h3v1h-3zM87 18h4v1h-4zM86 19h3v1h-3zM84 20h4v1h-4zM83 21h4v1h-4zM83 22h4v1h-4zM82 23h5v1h-5zM81 24h5v1h-5zM80 25h6v1h-6zM80 26h5v1h-5zM110 26h1v1h-1zM79 27h5v1h-5zM79 28h6v1h-6zM78 29h5v1h-5zM78 30h7v1h-7zM78 31h9v1h-9zM103 31h1v1h-1zM76 32h11v1h-11zM74 33h12v1h-12zM76 34h8v1h-8zM75 35h8v1h-8zM84 35h1v1h-1zM102 35h1v1h-1zM76 36h7v1h-7zM102 36h1v1h-1zM79 37h3v1h-3zM102 37h1v1h-1zM102 39h1v1h-1z" />
    <path fill="#d1b99b" d="M108 5h1v1h-1zM103 9h1v1h-1zM105 11h1v1h-1zM98 12h1v1h-1zM105 12h1v1h-1zM94 14h1v1h-1zM94 15h1v1h-1zM92 16h1v1h-1zM115 21h1v1h-1zM115 22h1v1h-1zM92 23h1v1h-1zM114 23h1v1h-1zM92 24h1v1h-1zM92 26h1v1h-1zM92 27h3v1h-3zM93 28h1v1h-1zM94 29h1v1h-1zM95 31h1v1h-1zM101 31h1v1h-1zM93 32h4v1h-4zM101 32h1v1h-1zM93 33h4v1h-4zM94 34h1v1h-1zM97 34h2v1h-2zM100 34h1v1h-1zM93 35h2v1h-2zM97 35h4v1h-4zM93 36h3v1h-3zM98 36h1v1h-1zM89 37h2v1h-2zM93 37h3v1h-3zM98 37h1v1h-1zM89 38h2v1h-2zM92 38h2v1h-2zM95 38h2v1h-2zM98 38h1v1h-1zM88 39h6v1h-6zM95 39h4v1h-4z" />
    <path fill="#d7c1a7" d="M108 3h1v1h-1zM100 6h1v1h-1zM100 11h5v1h-5zM96 13h1v1h-1zM95 15h1v1h-1zM96 16h1v1h-1zM94 17h2v1h-2zM91 19h1v1h-1zM115 20h1v1h-1zM91 22h1v1h-1zM115 23h1v1h-1zM90 24h2v1h-2zM90 25h3v1h-3zM90 26h2v1h-2zM90 27h2v1h-2zM90 28h3v1h-3zM91 29h3v1h-3zM91 30h3v1h-3zM90 31h4v1h-4zM102 31h1v1h-1zM90 32h3v1h-3zM90 33h3v1h-3zM101 33h1v1h-1zM90 34h4v1h-4zM101 34h1v1h-1zM89 35h4v1h-4zM101 35h1v1h-1zM88 36h5v1h-5zM99 36h2v1h-2zM87 37h2v1h-2zM91 37h2v1h-2zM99 37h2v1h-2zM86 38h3v1h-3zM91 38h1v1h-1zM99 38h2v1h-2zM85 39h3v1h-3zM99 39h2v1h-2z" />
    <path fill="#cdae8b" d="M104 12h1v1h-1zM96 15h1v1h-1zM96 17h1v1h-1zM92 21h1v1h-1zM92 22h1v1h-1zM114 22h1v1h-1zM93 26h2v1h-2zM94 28h2v1h-2zM95 29h1v1h-1zM94 30h3v1h-3zM94 31h1v1h-1zM96 31h1v1h-1zM97 32h1v1h-1zM100 32h1v1h-1zM97 33h2v1h-2zM100 33h1v1h-1zM95 34h2v1h-2zM99 34h1v1h-1zM95 35h2v1h-2zM96 36h2v1h-2zM96 37h2v1h-2zM94 38h1v1h-1zM97 38h1v1h-1zM94 39h1v1h-1z" />
    <path fill="#b25240" d="M105 4h1v1h-1zM107 12h1v1h-1zM100 13h2v1h-2zM99 14h1v1h-1zM104 14h1v1h-1zM108 14h1v1h-1zM105 15h1v1h-1zM104 16h1v1h-1zM109 16h1v1h-1zM105 17h3v1h-3zM109 17h1v1h-1zM107 18h1v1h-1zM94 19h1v1h-1zM93 20h1v1h-1zM95 20h2v1h-2zM103 20h1v1h-1zM106 20h1v1h-1zM93 21h1v1h-1zM102 21h1v1h-1zM107 21h1v1h-1zM102 22h2v1h-2zM109 22h1v1h-1zM95 25h1v1h-1z" />
    <path fill="#c36f5c" d="M103 8h1v1h-1zM109 8h1v1h-1zM105 9h1v1h-1zM106 10h1v1h-1zM98 13h1v1h-1zM98 14h1v1h-1zM105 14h1v1h-1zM106 15h1v1h-1zM107 16h1v1h-1zM98 17h1v1h-1zM113 17h1v1h-1zM94 18h1v1h-1zM98 18h1v1h-1zM101 18h4v1h-4zM95 19h2v1h-2zM99 19h5v1h-5zM97 20h3v1h-3zM94 24h1v1h-1zM100 29h1v1h-1z" />
    <path fill="#b56350" d="M105 3h1v1h-1zM109 6h1v1h-1zM99 13h1v1h-1zM103 13h1v1h-1zM97 14h1v1h-1zM97 15h1v1h-1zM108 15h1v1h-1zM98 16h1v1h-1zM108 16h1v1h-1zM99 17h1v1h-1zM103 17h2v1h-2zM100 20h3v1h-3zM97 21h5v1h-5zM93 22h1v1h-1zM99 22h3v1h-3zM96 26h1v1h-1z" />
    <path fill="#d99f8d" d="M105 2h1v1h-1zM102 3h1v1h-1zM107 4h1v1h-1zM101 8h1v1h-1zM104 9h1v1h-1zM105 10h1v1h-1zM111 10h2v1h-2zM106 11h1v1h-1zM99 12h1v1h-1zM103 12h1v1h-1zM106 12h1v1h-1zM105 13h2v1h-2zM113 14h1v1h-1zM107 29h1v1h-1zM101 30h3v1h-3z" />
    <path fill="#c87f6e" d="M103 3h1v1h-1zM102 8h1v1h-1zM110 8h1v1h-1zM101 12h1v1h-1zM104 13h1v1h-1zM107 13h1v1h-1zM107 15h1v1h-1zM113 15h1v1h-1zM97 16h1v1h-1zM97 17h1v1h-1zM97 18h1v1h-1zM99 18h2v1h-2zM97 19h2v1h-2zM110 25h1v1h-1zM108 28h1v1h-1z" />
    <path fill="#c6a57f" d="M95 14h1v1h-1zM93 15h1v1h-1zM92 17h1v1h-1zM92 20h1v1h-1zM93 24h1v1h-1zM93 25h1v1h-1zM95 27h1v1h-1zM96 28h1v1h-1zM96 29h1v1h-1zM97 30h1v1h-1zM97 31h1v1h-1zM100 31h1v1h-1zM98 32h2v1h-2zM99 33h1v1h-1z" />
    <path fill="#ca4a47" d="M102 4h1v1h-1zM101 5h4v1h-4zM107 5h1v1h-1zM101 6h5v1h-5zM101 7h4v1h-4zM106 7h2v1h-2zM105 8h1v1h-1zM106 9h1v1h-1zM109 9h1v1h-1zM110 10h1v1h-1zM110 15h1v1h-1zM111 16h1v1h-1zM104 29h1v1h-1z" />
    <path fill="#c45847" d="M103 4h1v1h-1zM106 6h1v1h-1zM108 7h1v1h-1zM104 8h1v1h-1zM98 15h1v1h-1zM110 16h1v1h-1zM113 16h1v1h-1zM108 17h1v1h-1zM112 17h1v1h-1zM105 18h2v1h-2zM108 18h2v1h-2zM104 19h3v1h-3zM105 20h1v1h-1z" />
    <path fill="#bf3d3e" d="M107 6h1v1h-1zM110 9h1v1h-1zM112 13h1v1h-1zM111 15h1v1h-1zM95 23h1v1h-1zM106 23h2v1h-2zM96 24h1v1h-1zM106 24h1v1h-1zM96 25h1v1h-1zM105 25h1v1h-1zM104 26h1v1h-1zM104 27h1v1h-1zM103 29h1v1h-1z" />
    <path fill="#9f4e3b" d="M102 13h1v1h-1zM103 14h1v1h-1zM104 15h1v1h-1zM106 16h1v1h-1zM100 17h1v1h-1zM93 18h1v1h-1zM110 18h1v1h-1zM93 19h1v1h-1zM97 22h2v1h-2zM104 22h1v1h-1zM98 23h4v1h-4zM97 26h1v1h-1zM99 27h1v1h-1z" />
    <path fill="#ad413e" d="M105 5h1v1h-1zM109 7h1v1h-1zM109 15h1v1h-1zM105 16h1v1h-1zM94 21h3v1h-3zM103 21h1v1h-1zM94 22h2v1h-2zM94 23h1v1h-1zM110 23h1v1h-1zM95 24h1v1h-1zM110 24h1v1h-1zM106 29h1v1h-1z" />
    <path fill="#c39773" d="M108 4h1v1h-1zM97 13h1v1h-1zM93 16h1v1h-1zM92 18h1v1h-1zM95 18h2v1h-2zM92 19h1v1h-1zM93 23h1v1h-1zM94 25h1v1h-1zM97 29h1v1h-1zM100 30h1v1h-1zM98 31h2v1h-2z" />
    <path fill="#b23130" d="M108 8h1v1h-1zM107 10h1v1h-1zM107 11h2v1h-2zM109 14h2v1h-2zM112 15h1v1h-1zM107 22h1v1h-1zM105 24h1v1h-1zM104 25h1v1h-1zM103 27h1v1h-1zM100 28h1v1h-1zM102 29h1v1h-1z" />
    <path fill="#d3867c" d="M101 4h1v1h-1zM104 4h1v1h-1zM112 11h1v1h-1zM100 12h1v1h-1zM102 12h1v1h-1zM112 12h1v1h-1zM106 14h2v1h-2zM109 27h1v1h-1z" />
    <path fill="#cf3f40" d="M105 7h1v1h-1zM106 8h2v1h-2zM112 16h1v1h-1zM107 24h1v1h-1zM106 25h1v1h-1zM105 26h2v1h-2zM105 27h2v1h-2zM104 28h2v1h-2z" />
    <path fill="#c73336" d="M107 9h2v1h-2zM108 10h2v1h-2zM109 11h3v1h-3zM110 12h2v1h-2zM111 13h1v1h-1zM112 14h1v1h-1zM107 25h1v1h-1zM103 28h1v1h-1z" />
    <path fill="#ae2125" d="M108 12h2v1h-2zM109 13h2v1h-2zM111 14h1v1h-1zM107 26h1v1h-1zM109 26h1v1h-1zM101 28h2v1h-2zM106 28h1v1h-1zM105 29h1v1h-1z" />
    <path fill="#901a1f" d="M108 13h1v1h-1zM105 23h1v1h-1zM104 24h1v1h-1zM103 25h1v1h-1zM100 26h1v1h-1zM102 26h1v1h-1zM100 27h2v1h-2z" />
    <path fill="#a23630" d="M94 20h1v1h-1zM104 21h2v1h-2zM96 22h1v1h-1zM96 23h1v1h-1zM108 23h1v1h-1zM101 29h1v1h-1z" />
    <path fill="#87362b" d="M105 22h1v1h-1zM97 23h1v1h-1zM102 23h2v1h-2zM99 24h2v1h-2zM97 25h3v1h-3zM99 26h1v1h-1z" />
    <path fill="#7a462a" d="M102 14h1v1h-1zM100 15h1v1h-1zM101 16h2v1h-2zM98 24h1v1h-1zM98 26h1v1h-1z" />
    <path fill="#a0292a" d="M106 21h1v1h-1zM106 22h1v1h-1zM109 23h1v1h-1zM103 26h1v1h-1zM102 27h1v1h-1z" />
    <path fill="#9f070e" d="M108 24h2v1h-2zM108 25h2v1h-2zM108 26h1v1h-1zM107 27h2v1h-2zM107 28h1v1h-1z" />
    <path fill="#dea44f" d="M113 18h1v1h-1zM113 19h2v1h-2zM112 20h3v1h-3zM114 21h1v1h-1z" />
    <path fill="#751a17" d="M104 23h1v1h-1zM97 24h1v1h-1zM101 24h1v1h-1zM100 25h1v1h-1z" />
    <path fill="#bd8b5d" d="M95 26h1v1h-1zM96 27h1v1h-1zM97 28h1v1h-1zM98 30h2v1h-2z" />
    <path fill="#b67c4e" d="M96 14h1v1h-1zM93 17h1v1h-1zM98 29h2v1h-2z" />
    <path fill="#9f6642" d="M100 14h1v1h-1zM97 27h2v1h-2zM98 28h2v1h-2z" />
    <path fill="#974b1b" d="M103 15h1v1h-1zM103 16h1v1h-1zM108 22h1v1h-1z" />
    <path fill="#d56f3d" d="M110 17h2v1h-2zM107 19h3v1h-3zM104 20h1v1h-1z" />
    <path fill="#c1762f" d="M111 18h1v1h-1zM108 21h1v1h-1zM110 22h1v1h-1z" />
    <path fill="#d08c30" d="M110 19h1v1h-1zM110 20h1v1h-1zM110 21h2v1h-2z" />
    <path fill="#c98131" d="M111 19h1v1h-1zM109 20h1v1h-1zM109 21h1v1h-1z" />
    <path fill="#d8993f" d="M112 19h1v1h-1zM111 20h1v1h-1zM112 21h1v1h-1z" />
    <path fill="#700b10" d="M102 24h2v1h-2zM101 25h2v1h-2zM101 26h1v1h-1z" />
    <path fill="#4a2a18" d="M101 14h1v1h-1zM102 15h1v1h-1z" />
    <path fill="#ab621e" d="M99 15h1v1h-1zM107 20h1v1h-1z" />
    <path fill="#a3581f" d="M99 16h2v1h-2zM101 17h2v1h-2z" />
    <path fill="#b76d21" d="M112 18h1v1h-1zM108 20h1v1h-1z" />
    <path fill="#d1a05b" d="M113 21h1v1h-1zM112 22h2v1h-2z" />
    <path fill="#0b0102" d="M101 15h1v1h-1z" />
    <path fill="#d1914a" d="M111 22h1v1h-1z" />
  </>
);

export function ChickenRig({
  size = 48,
  hungry = false,
  animState = 'idle',
  walkPhase = 0,
  producePop = false,
}) {
  const isMoving = animState === 'walk' || animState === 'run';
  const isRun = animState === 'run';
  const isEat = animState === 'eat';
  const isIdle = animState === 'idle';

  // Alternating bipedal leg stride (180° out of phase)
  const legAmp = isRun ? 26 : 19;
  const stride = isMoving ? Math.sin(walkPhase) : 0;
  const leftLegRot = stride * legAmp;
  const rightLegRot = -stride * legAmp;
  const leftLegLift = isMoving ? Math.max(0, Math.cos(walkPhase)) * (isRun ? 6 : 4) : 0;
  const rightLegLift = isMoving ? Math.max(0, -Math.cos(walkPhase)) * (isRun ? 6 : 4) : 0;

  // Bird body bounce (twice per stride) + slight pitch (gentle dip forward while eating)
  const bodyBob = isMoving ? Math.abs(Math.sin(walkPhase)) * (isRun ? 4.5 : 2.5) : 0;
  const bodyTilt = isMoving ? Math.sin(walkPhase) * (isRun ? 3.2 : 1.6) : 0;

  // Classic chicken head-bob forward/back while walking
  const headBobRot = isMoving ? Math.sin(walkPhase * 2) * (isRun ? 6 : 4) : 0;
  const headBobX = isMoving ? Math.cos(walkPhase * 2) * (isRun ? 2 : 1.2) : 0;

  // Tail wag synced to stride
  const tailRot = isMoving ? Math.sin(walkPhase * 2 + 0.5) * (isRun ? 9 : 5.5) : 0;

  const filter = hungry
    ? 'drop-shadow(0 0 4px rgba(211, 47, 47, 0.9)) drop-shadow(0 2px 2px rgba(0, 0, 0, 0.25))'
    : 'drop-shadow(0 2px 2px rgba(0, 0, 0, 0.25))';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 -4 125 130"
      shapeRendering="crispEdges"
      role="img"
      aria-label="Chicken"
      style={{
        display: 'block',
        overflow: 'visible',
        pointerEvents: 'none',
        filter,
        animation: producePop
          ? 'animalProducePop 0.42s ease-out'
          : isIdle
          ? 'animalIdleBreathe 2.1s ease-in-out infinite'
          : 'none',
        transformOrigin: '62px 118px',
      }}
    >
      {/* Left / back leg */}
      <g
        style={{
          transform: `translateY(${-leftLegLift.toFixed(1)}px) rotate(${leftLegRot.toFixed(1)}deg)`,
          transformOrigin: '49px 99px',
        }}
      >
        {LEFT_LEG}
      </g>

      {/* Right / front leg */}
      <g
        style={{
          transform: `translateY(${-rightLegLift.toFixed(1)}px) rotate(${rightLegRot.toFixed(1)}deg)`,
          transformOrigin: '69px 99px',
        }}
      >
        {RIGHT_LEG}
      </g>

      {/* Body + Tail + Head (single cohesive silhouette — dips slightly when pecking) */}
      <g
        className={isEat ? 'hen-body-eat' : undefined}
        style={{
          transform: isEat
            ? undefined
            : `translateY(${-bodyBob.toFixed(1)}px) rotate(${bodyTilt.toFixed(1)}deg)`,
          transformOrigin: '60px 88px',
        }}
      >
        {/* Soft rounded joint caps inside body seams (prevents gaps during wag/peck) */}
        <ellipse cx="25" cy="63" rx="7" ry="13" fill="#e8dccb" />
        <ellipse cx="89" cy="37" rx="15" ry="12" fill="#efe4d2" />

        <g
          style={{
            transform: `rotate(${tailRot.toFixed(1)}deg)`,
            transformOrigin: '24px 63px',
          }}
        >
          {TAIL}
        </g>

        <g>{BODY}</g>

        <g
          className={isEat ? 'hen-head-peck' : undefined}
          style={{
            transform: isEat
              ? undefined
              : `translateX(${headBobX.toFixed(1)}px) rotate(${headBobRot.toFixed(1)}deg)`,
            transformOrigin: '88px 36px',
          }}
        >
          {HEAD}
        </g>
      </g>
    </svg>
  );
}
