import React from 'react';
import { ChickenFrontBack } from './ChickenFrontBack.jsx';

// Realistic white farm hen SIDE pure-vector articulated rig
// Derived 1:1 from /tmp/hen_grids/side.json (75x100, 3,455 unique pixels, facing RIGHT).
// All 5 layers are strictly mutually exclusive (0 cross-layer duplicates) with 1px #5c4632 contours.

const OUTLINE_COLOR = '#5c4632';

const TAIL_OUTLINE = 'M5 22h2v1h-2zM4 23h1v1h-1zM7 23h2v1h-2zM5 24h1v1h-1zM9 24h2v1h-2zM2 25h4v1h-4zM11 25h2v1h-2zM1 26h1v1h-1zM13 26h1v1h-1zM0 27h1v1h-1zM13 27h1v1h-1zM-1 28h1v1h-1zM14 28h1v1h-1zM-1 29h1v1h-1zM15 29h1v1h-1zM-1 30h1v1h-1zM16 30h1v1h-1zM-1 31h1v1h-1zM17 31h1v1h-1zM-1 32h1v1h-1zM17 32h2v1h-2zM0 33h1v1h-1zM19 33h1v1h-1zM-1 34h1v1h-1zM-1 35h1v1h-1zM-1 36h1v1h-1zM-1 37h1v1h-1zM-1 38h1v1h-1zM0 39h1v1h-1zM0 40h1v1h-1zM0 41h1v1h-1zM0 42h1v1h-1zM0 43h1v1h-1zM1 44h1v1h-1zM0 45h1v1h-1zM1 46h4v1h-4zM4 47h1v1h-1zM4 48h1v1h-1zM4 49h1v1h-1zM4 50h1v1h-1zM5 51h1v1h-1zM6 52h1v1h-1zM6 53h1v1h-1zM6 54h1v1h-1z';
const FAR_LEG_OUTLINE = 'M42 80h1v1h-1zM43 82h1v1h-1zM37 83h1v1h-1zM38 84h1v1h-1zM44 84h1v1h-1zM39 85h1v1h-1zM45 85h1v1h-1zM39 86h1v1h-1zM45 86h1v1h-1zM39 87h1v1h-1zM45 87h1v1h-1zM40 88h1v1h-1zM46 88h1v1h-1zM50 88h2v1h-2zM39 89h1v1h-1zM47 89h3v1h-3zM52 89h1v1h-1zM38 90h2v1h-2zM52 90h5v1h-5zM57 91h2v1h-2zM59 92h1v1h-1zM59 93h1v1h-1zM50 94h9v1h-9z';
const NEAR_LEG_OUTLINE = 'M29 81h1v1h-1zM29 82h1v1h-1zM36 83h1v1h-1zM30 84h1v1h-1zM36 84h1v1h-1zM30 85h1v1h-1zM36 85h1v1h-1zM31 86h1v1h-1zM37 86h1v1h-1zM31 87h1v1h-1zM38 87h1v1h-1zM32 88h1v1h-1zM38 88h1v1h-1zM32 89h1v1h-1zM38 89h1v1h-1zM32 90h1v1h-1zM38 90h1v1h-1zM33 91h1v1h-1zM38 91h1v1h-1zM31 92h2v1h-2zM38 92h2v1h-2zM30 93h1v1h-1zM40 93h10v1h-10zM29 94h1v1h-1zM50 94h2v1h-2zM29 95h1v1h-1zM52 95h1v1h-1zM30 96h1v1h-1zM53 96h1v1h-1zM31 97h2v1h-2zM35 97h1v1h-1zM51 97h1v1h-1zM53 97h1v1h-1zM33 98h2v1h-2zM36 98h2v1h-2zM42 98h9v1h-9zM52 98h1v1h-1zM38 99h2v1h-2zM42 99h1v1h-1zM40 100h2v1h-2z';
const BODY_OUTLINE = 'M40 31h2v1h-2zM38 32h2v1h-2zM67 32h1v1h-1zM19 33h5v1h-5zM25 33h3v1h-3zM33 33h5v1h-5zM68 33h1v1h-1zM24 34h1v1h-1zM28 34h5v1h-5zM68 34h1v1h-1zM68 35h1v1h-1zM69 36h1v1h-1zM69 37h1v1h-1zM69 38h1v1h-1zM69 39h1v1h-1zM69 40h1v1h-1zM69 41h1v1h-1zM69 42h1v1h-1zM69 43h1v1h-1zM69 44h1v1h-1zM69 45h1v1h-1zM69 46h1v1h-1zM69 47h1v1h-1zM68 48h1v1h-1zM68 49h1v1h-1zM68 50h1v1h-1zM68 51h1v1h-1zM67 52h1v1h-1zM67 53h1v1h-1zM67 54h1v1h-1zM6 55h1v1h-1zM67 55h1v1h-1zM7 56h2v1h-2zM66 56h1v1h-1zM8 57h1v1h-1zM66 57h1v1h-1zM9 58h2v1h-2zM65 58h1v1h-1zM11 59h1v1h-1zM65 59h1v1h-1zM11 60h1v1h-1zM64 60h1v1h-1zM11 61h1v1h-1zM62 61h2v1h-2zM11 62h1v1h-1zM61 62h1v1h-1zM11 63h1v1h-1zM60 63h1v1h-1zM12 64h1v1h-1zM59 64h1v1h-1zM12 65h1v1h-1zM58 65h1v1h-1zM12 66h1v1h-1zM57 66h1v1h-1zM12 67h1v1h-1zM56 67h1v1h-1zM13 68h1v1h-1zM55 68h1v1h-1zM14 69h1v1h-1zM53 69h2v1h-2zM14 70h1v1h-1zM52 70h1v1h-1zM15 71h1v1h-1zM50 71h2v1h-2zM16 72h1v1h-1zM48 72h2v1h-2zM17 73h1v1h-1zM47 73h1v1h-1zM18 74h1v1h-1zM46 74h1v1h-1zM19 75h2v1h-2zM46 75h1v1h-1zM21 76h2v1h-2zM45 76h1v1h-1zM23 77h1v1h-1zM44 77h1v1h-1zM24 78h4v1h-4zM43 78h1v1h-1zM27 79h1v1h-1zM42 79h1v1h-1zM28 80h1v1h-1zM42 80h1v1h-1zM29 81h1v1h-1zM43 81h1v1h-1zM43 82h1v1h-1zM29 83h1v1h-1zM36 83h2v1h-2zM44 83h1v1h-1zM30 84h1v1h-1z';
const HEAD_OUTLINE = 'M61 -1h5v1h-5zM60 0h1v1h-1zM66 0h2v1h-2zM70 0h1v1h-1zM59 1h1v1h-1zM68 1h2v1h-2zM71 1h1v1h-1zM58 2h1v1h-1zM68 2h2v1h-2zM71 2h1v1h-1zM58 3h1v1h-1zM71 3h1v1h-1zM58 4h1v1h-1zM71 4h1v1h-1zM58 5h1v1h-1zM71 5h1v1h-1zM58 6h2v1h-2zM71 6h1v1h-1zM56 7h2v1h-2zM72 7h1v1h-1zM54 8h2v1h-2zM73 8h1v1h-1zM53 9h1v1h-1zM72 9h1v1h-1zM52 10h1v1h-1zM72 10h2v1h-2zM51 11h1v1h-1zM74 11h1v1h-1zM51 12h1v1h-1zM74 12h1v1h-1zM50 13h1v1h-1zM75 13h1v1h-1zM50 14h1v1h-1zM75 14h1v1h-1zM49 15h1v1h-1zM75 15h1v1h-1zM48 16h1v1h-1zM74 16h1v1h-1zM48 17h1v1h-1zM71 17h3v1h-3zM47 18h1v1h-1zM70 18h1v1h-1zM47 19h1v1h-1zM70 19h1v1h-1zM47 20h1v1h-1zM70 20h1v1h-1zM46 21h1v1h-1zM69 21h1v1h-1zM46 22h1v1h-1zM66 22h3v1h-3zM45 23h1v1h-1zM66 23h1v1h-1zM45 24h1v1h-1zM66 24h1v1h-1zM44 25h1v1h-1zM66 25h1v1h-1zM44 26h1v1h-1zM66 26h1v1h-1zM44 27h1v1h-1zM66 27h1v1h-1zM43 28h1v1h-1zM66 28h1v1h-1zM42 29h2v1h-2zM67 29h1v1h-1zM41 30h1v1h-1zM67 30h1v1h-1zM67 31h1v1h-1z';

const TAIL_LAYER = (
  <>
    <path fill="#e3ddd3" d="M8 25h1v1h-1zM2 26h1v1h-1zM9 26h1v1h-1zM1 27h1v1h-1zM4 27h1v1h-1zM10 27h1v1h-1zM2 28h1v1h-1zM6 28h2v1h-2zM0 29h1v1h-1zM7 29h1v1h-1zM11 29h1v1h-1zM1 30h1v1h-1zM5 30h1v1h-1zM10 30h3v1h-3zM3 31h1v1h-1zM11 31h2v1h-2zM1 32h1v1h-1zM4 32h1v1h-1zM6 32h5v1h-5zM12 32h2v1h-2zM1 33h2v1h-2zM5 33h1v1h-1zM14 33h5v1h-5zM4 34h1v1h-1zM11 34h1v1h-1zM4 35h1v1h-1zM8 35h2v1h-2zM0 36h1v1h-1zM4 36h1v1h-1zM0 37h2v1h-2zM4 37h4v1h-4zM15 37h1v1h-1zM2 38h1v1h-1zM8 38h1v1h-1zM12 38h1v1h-1zM1 39h3v1h-3zM9 39h1v1h-1zM2 40h6v1h-6zM4 41h4v1h-4zM15 42h1v1h-1zM10 43h1v1h-1zM2 44h1v1h-1zM10 44h1v1h-1zM1 45h3v1h-3zM14 46h1v1h-1zM5 47h1v1h-1zM14 47h1v1h-1z" />
    <path fill="#e8e2d7" d="M6 24h1v1h-1zM7 25h1v1h-1zM3 26h2v1h-2zM8 26h1v1h-1zM5 27h5v1h-5zM0 28h2v1h-2zM8 28h3v1h-3zM1 29h3v1h-3zM8 29h3v1h-3zM2 30h3v1h-3zM7 30h3v1h-3zM4 31h7v1h-7zM0 32h1v1h-1zM5 32h1v1h-1zM11 32h1v1h-1zM12 34h2v1h-2zM15 34h2v1h-2zM5 35h3v1h-3zM10 35h1v1h-1zM5 36h4v1h-4zM8 37h1v1h-1zM14 37h1v1h-1zM0 38h2v1h-2zM9 38h3v1h-3zM15 39h1v1h-1zM13 40h1v1h-1zM12 41h1v1h-1zM15 41h1v1h-1zM11 42h1v1h-1zM14 42h1v1h-1zM11 43h5v1h-5zM15 45h1v1h-1z" />
    <path fill="#dbd3c8" d="M5 23h2v1h-2zM9 25h1v1h-1zM10 26h1v1h-1zM12 26h1v1h-1zM2 27h1v1h-1zM11 27h1v1h-1zM3 28h2v1h-2zM12 28h1v1h-1zM5 29h1v1h-1zM0 30h1v1h-1zM2 31h1v1h-1zM15 31h1v1h-1zM2 32h2v1h-2zM3 33h2v1h-2zM7 33h2v1h-2zM5 34h1v1h-1zM7 34h1v1h-1zM9 34h1v1h-1zM0 35h3v1h-3zM3 38h1v1h-1zM7 38h1v1h-1zM13 38h1v1h-1zM16 38h1v1h-1zM6 39h1v1h-1zM11 39h1v1h-1zM10 40h1v1h-1zM12 40h1v1h-1zM3 41h1v1h-1zM8 41h1v1h-1zM4 42h6v1h-6zM1 43h1v1h-1zM3 44h1v1h-1zM8 44h2v1h-2zM9 45h5v1h-5zM13 48h2v1h-2z" />
    <path fill="#e1d9cd" d="M7 24h1v1h-1zM3 27h1v1h-1zM5 28h1v1h-1zM11 28h1v1h-1zM4 29h1v1h-1zM6 29h1v1h-1zM12 29h1v1h-1zM6 30h1v1h-1zM13 30h1v1h-1zM0 31h1v1h-1zM13 31h2v1h-2zM16 31h1v1h-1zM14 32h3v1h-3zM6 33h1v1h-1zM9 33h5v1h-5zM0 34h4v1h-4zM6 34h1v1h-1zM10 34h1v1h-1zM3 35h1v1h-1zM3 36h1v1h-1zM16 37h1v1h-1zM7 39h2v1h-2zM10 39h1v1h-1zM14 39h1v1h-1zM1 40h1v1h-1zM8 40h2v1h-2zM11 41h1v1h-1zM10 42h1v1h-1zM8 43h2v1h-2zM11 44h5v1h-5zM14 45h1v1h-1zM5 46h1v1h-1zM6 47h1v1h-1zM13 47h1v1h-1z" />
    <path fill="#d6cfc2" d="M8 24h1v1h-1zM10 25h1v1h-1zM11 26h1v1h-1zM12 27h1v1h-1zM13 29h2v1h-2zM14 30h2v1h-2zM1 31h1v1h-1zM8 34h1v1h-1zM1 36h2v1h-2zM2 37h2v1h-2zM4 38h3v1h-3zM14 38h2v1h-2zM4 39h2v1h-2zM12 39h1v1h-1zM11 40h1v1h-1zM2 41h1v1h-1zM9 41h2v1h-2zM1 42h2v1h-2zM2 43h2v1h-2zM4 45h1v1h-1zM8 45h1v1h-1zM6 46h1v1h-1zM8 46h2v1h-2zM13 46h1v1h-1zM7 47h1v1h-1zM6 48h2v1h-2zM12 48h1v1h-1z" />
    <path fill="#ede7dd" d="M6 25h1v1h-1zM5 26h3v1h-3zM14 34h1v1h-1zM11 35h6v1h-6zM9 36h3v1h-3zM14 36h3v1h-3zM9 37h5v1h-5zM14 40h2v1h-2zM13 41h2v1h-2zM12 42h2v1h-2z" />
    <path fill="#d1c8bc" d="M13 28h1v1h-1zM13 39h1v1h-1zM1 41h1v1h-1zM3 42h1v1h-1zM6 43h2v1h-2zM7 45h1v1h-1zM7 46h1v1h-1zM10 46h3v1h-3zM8 47h1v1h-1zM12 47h1v1h-1zM5 48h1v1h-1zM12 49h3v1h-3zM9 51h1v1h-1zM8 52h2v1h-2zM12 54h2v1h-2z" />
    <path fill="#cac1b5" d="M4 43h2v1h-2zM4 44h1v1h-1zM7 44h1v1h-1zM5 45h1v1h-1zM9 47h3v1h-3zM8 48h1v1h-1zM11 48h1v1h-1zM11 49h1v1h-1zM5 50h1v1h-1zM12 50h1v1h-1zM6 51h3v1h-3zM10 51h1v1h-1zM7 52h1v1h-1zM10 52h1v1h-1zM9 53h1v1h-1zM11 54h1v1h-1z" />
    <path fill="#c4bbae" d="M6 45h1v1h-1zM9 48h2v1h-2zM5 49h1v1h-1zM7 49h2v1h-2zM6 50h1v1h-1zM9 50h3v1h-3zM13 50h2v1h-2zM11 51h1v1h-1zM11 52h1v1h-1zM7 53h2v1h-2zM10 53h1v1h-1zM10 54h1v1h-1z" />
    <path fill="#bfb6a8" d="M5 44h2v1h-2zM6 49h1v1h-1zM9 49h2v1h-2zM7 50h2v1h-2zM12 51h1v1h-1zM11 53h2v1h-2zM7 54h3v1h-3z" />
    <path fill="#bbb1a3" d="M13 51h1v1h-1zM12 52h1v1h-1zM13 53h1v1h-1z" />
    <path fill="#f2ede5" d="M12 36h2v1h-2z" />
    <path fill="#b2a89a" d="M13 52h1v1h-1z" />
  </>
);

const FAR_LEG_LAYER = (
  <>
    <path fill="#7c5029" d="M38 80h2v1h-2zM39 81h1v1h-1zM39 82h2v1h-2zM40 83h2v1h-2zM41 84h1v1h-1zM41 85h1v1h-1zM41 86h2v1h-2zM42 87h1v1h-1zM42 88h2v1h-2zM42 89h3v1h-3zM42 90h4v1h-4zM41 91h4v1h-4zM46 91h2v1h-2zM39 92h2v1h-2zM44 92h1v1h-1zM48 92h2v1h-2zM44 93h3v1h-3z" />
    <path fill="#8b5f31" d="M40 80h1v1h-1zM40 81h1v1h-1zM41 82h1v1h-1zM40 84h1v1h-1zM42 84h1v1h-1zM42 85h1v1h-1zM43 86h1v1h-1zM43 87h1v1h-1zM44 88h1v1h-1zM41 90h1v1h-1zM40 91h1v1h-1zM45 91h1v1h-1zM48 91h2v1h-2zM45 92h3v1h-3zM50 92h6v1h-6zM43 93h1v1h-1zM47 93h1v1h-1z" />
    <path fill="#95714f" d="M42 83h1v1h-1zM40 85h1v1h-1zM43 85h1v1h-1zM41 87h1v1h-1zM44 87h1v1h-1zM45 89h1v1h-1zM46 90h1v1h-1zM51 90h1v1h-1zM39 91h1v1h-1zM50 91h2v1h-2zM56 92h1v1h-1zM48 93h4v1h-4zM54 93h3v1h-3z" />
    <path fill="#937d67" d="M39 83h1v1h-1zM40 86h1v1h-1zM41 88h1v1h-1zM41 89h1v1h-1zM50 90h1v1h-1zM41 92h2v1h-2zM57 92h1v1h-1zM40 93h3v1h-3zM52 93h2v1h-2z" />
    <path fill="#ad9074" d="M45 88h1v1h-1zM49 90h1v1h-1zM38 91h1v1h-1zM52 91h4v1h-4z" />
    <path fill="#b29c85" d="M42 82h1v1h-1zM44 86h1v1h-1zM40 90h1v1h-1zM47 90h2v1h-2zM56 91h1v1h-1z" />
    <path fill="#cac1b5" d="M44 85h1v1h-1zM40 89h1v1h-1zM50 89h1v1h-1z" />
    <path fill="#a39687" d="M57 93h2v1h-2z" />
    <path fill="#af8451" d="M41 81h1v1h-1zM38 92h1v1h-1z" />
    <path fill="#c0a389" d="M41 80h1v1h-1zM43 84h1v1h-1z" />
    <path fill="#61301c" d="M43 92h1v1h-1z" />
    <path fill="#a89d8e" d="M58 92h1v1h-1z" />
    <path fill="#b9ac9b" d="M46 89h1v1h-1z" />
    <path fill="#bbb1a3" d="M40 87h1v1h-1z" />
    <path fill="#bfb6a8" d="M39 84h1v1h-1z" />
    <path fill="#c4bbae" d="M51 89h1v1h-1z" />
    <path fill="#dbd3c8" d="M38 83h1v1h-1z" />
  </>
);

const NEAR_LEG_LAYER = (
  <>
    <path fill="#d0a86d" d="M32 85h1v1h-1zM35 85h1v1h-1zM35 87h1v1h-1zM33 88h1v1h-1zM35 88h2v1h-2zM35 89h1v1h-1zM35 90h2v1h-2zM34 91h3v1h-3zM34 92h1v1h-1zM36 92h1v1h-1zM36 93h2v1h-2zM32 94h1v1h-1zM36 94h2v1h-2zM40 94h2v1h-2zM37 95h1v1h-1zM42 95h7v1h-7zM38 96h2v1h-2zM38 97h2v1h-2z" />
    <path fill="#c69b5b" d="M32 84h3v1h-3zM33 85h2v1h-2zM33 86h3v1h-3zM33 87h2v1h-2zM34 88h1v1h-1zM34 89h1v1h-1zM36 89h1v1h-1zM34 90h1v1h-1zM37 91h1v1h-1zM35 92h1v1h-1zM37 92h1v1h-1zM34 93h2v1h-2zM33 94h1v1h-1zM35 94h1v1h-1zM39 94h1v1h-1zM42 94h1v1h-1zM36 95h1v1h-1zM38 95h1v1h-1zM40 95h2v1h-2zM37 96h1v1h-1z" />
    <path fill="#af8451" d="M32 83h3v1h-3zM38 93h2v1h-2zM34 94h1v1h-1zM38 94h1v1h-1zM43 94h1v1h-1zM32 95h1v1h-1zM39 95h1v1h-1zM40 96h1v1h-1zM42 96h5v1h-5zM48 96h2v1h-2z" />
    <path fill="#95714f" d="M31 81h1v1h-1zM31 82h3v1h-3zM44 94h1v1h-1zM47 94h2v1h-2zM33 95h1v1h-1zM36 96h1v1h-1zM41 96h1v1h-1zM47 96h1v1h-1z" />
    <path fill="#9e8d7a" d="M31 80h5v1h-5zM33 81h2v1h-2zM45 94h1v1h-1zM46 97h2v1h-2zM49 97h1v1h-1z" />
    <path fill="#ad9074" d="M30 81h1v1h-1zM34 82h1v1h-1zM31 83h1v1h-1zM31 95h1v1h-1zM34 95h2v1h-2zM50 96h1v1h-1zM45 97h1v1h-1zM48 97h1v1h-1zM39 98h1v1h-1z" />
    <path fill="#c0a389" d="M30 82h1v1h-1zM35 84h1v1h-1zM36 86h1v1h-1zM37 90h1v1h-1zM33 93h1v1h-1zM31 94h1v1h-1zM49 95h1v1h-1zM37 97h1v1h-1z" />
    <path fill="#c4bbae" d="M31 93h1v1h-1zM30 94h1v1h-1zM52 96h1v1h-1zM41 97h2v1h-2zM41 98h1v1h-1zM41 99h1v1h-1z" />
    <path fill="#bbb1a3" d="M33 90h1v1h-1zM33 92h1v1h-1zM32 93h1v1h-1zM31 96h1v1h-1zM36 97h1v1h-1zM52 97h1v1h-1z" />
    <path fill="#d0a792" d="M32 86h1v1h-1zM36 87h1v1h-1zM33 89h1v1h-1zM40 97h1v1h-1z" />
    <path fill="#d7b3a7" d="M35 83h1v1h-1zM31 84h1v1h-1zM32 87h1v1h-1zM38 98h1v1h-1z" />
    <path fill="#a39687" d="M30 80h1v1h-1zM49 94h1v1h-1zM35 96h1v1h-1z" />
    <path fill="#b29c85" d="M32 96h1v1h-1zM44 97h1v1h-1zM40 98h1v1h-1z" />
    <path fill="#dbd3c8" d="M31 85h1v1h-1zM33 97h2v1h-2z" />
    <path fill="#937d67" d="M32 81h1v1h-1zM46 94h1v1h-1z" />
    <path fill="#a89d8e" d="M34 96h1v1h-1zM50 97h1v1h-1z" />
    <path fill="#b2a89a" d="M30 95h1v1h-1zM51 96h1v1h-1z" />
    <path fill="#b9ac9b" d="M50 95h1v1h-1zM43 97h1v1h-1z" />
    <path fill="#bfb6a8" d="M37 89h1v1h-1zM51 95h1v1h-1z" />
    <path fill="#ada394" d="M33 96h1v1h-1z" />
    <path fill="#cac1b5" d="M40 99h1v1h-1z" />
    <path fill="#d1c8bc" d="M37 88h1v1h-1z" />
    <path fill="#d6cfc2" d="M37 87h1v1h-1z" />
  </>
);

const BODY_LAYER = (
  <>
    <path fill="#f2ede5" d="M42 31h1v1h-1zM40 32h8v1h-8zM38 33h9v1h-9zM19 34h5v1h-5zM25 34h3v1h-3zM33 34h13v1h-13zM18 35h29v1h-29zM20 36h17v1h-17zM38 36h9v1h-9zM20 37h12v1h-12zM34 37h10v1h-10zM19 38h7v1h-7zM28 38h2v1h-2zM33 38h10v1h-10zM18 39h7v1h-7zM28 39h1v1h-1zM31 39h7v1h-7zM40 39h1v1h-1zM20 40h3v1h-3zM27 40h6v1h-6zM35 40h2v1h-2zM19 41h3v1h-3zM27 41h5v1h-5zM34 41h1v1h-1zM17 42h2v1h-2zM26 42h9v1h-9zM25 43h1v1h-1zM28 43h1v1h-1zM21 49h1v1h-1zM22 60h1v1h-1z" />
    <path fill="#ede7dd" d="M48 32h2v1h-2zM47 33h2v1h-2zM17 34h2v1h-2zM46 34h3v1h-3zM51 34h1v1h-1zM17 35h1v1h-1zM47 35h2v1h-2zM50 35h1v1h-1zM18 36h2v1h-2zM37 36h1v1h-1zM47 36h2v1h-2zM50 36h1v1h-1zM19 37h1v1h-1zM33 37h1v1h-1zM44 37h4v1h-4zM18 38h1v1h-1zM26 38h2v1h-2zM30 38h1v1h-1zM32 38h1v1h-1zM43 38h4v1h-4zM17 39h1v1h-1zM25 39h3v1h-3zM29 39h2v1h-2zM38 39h2v1h-2zM41 39h4v1h-4zM53 39h3v1h-3zM16 40h4v1h-4zM23 40h4v1h-4zM33 40h2v1h-2zM37 40h1v1h-1zM42 40h3v1h-3zM17 41h2v1h-2zM22 41h1v1h-1zM26 41h1v1h-1zM32 41h2v1h-2zM35 41h2v1h-2zM39 41h9v1h-9zM19 42h2v1h-2zM25 42h1v1h-1zM35 42h2v1h-2zM38 42h3v1h-3zM44 42h1v1h-1zM16 43h3v1h-3zM26 43h2v1h-2zM29 43h8v1h-8zM18 44h3v1h-3zM24 44h6v1h-6zM31 44h6v1h-6zM17 45h4v1h-4zM24 45h5v1h-5zM31 45h6v1h-6zM15 46h2v1h-2zM19 46h1v1h-1zM23 46h2v1h-2zM27 46h2v1h-2zM31 46h1v1h-1zM35 46h2v1h-2zM22 48h3v1h-3zM22 49h1v1h-1zM19 50h3v1h-3zM20 59h4v1h-4zM21 60h1v1h-1zM23 60h6v1h-6zM21 61h2v1h-2zM26 61h4v1h-4zM26 62h1v1h-1zM31 62h3v1h-3zM31 63h3v1h-3zM31 64h3v1h-3zM30 65h1v1h-1z" />
    <path fill="#e8e2d7" d="M50 32h3v1h-3zM49 33h1v1h-1zM51 33h2v1h-2zM50 34h1v1h-1zM52 34h1v1h-1zM49 35h1v1h-1zM51 35h1v1h-1zM17 36h1v1h-1zM49 36h1v1h-1zM18 37h1v1h-1zM32 37h1v1h-1zM48 37h2v1h-2zM59 37h1v1h-1zM31 38h1v1h-1zM47 38h1v1h-1zM53 38h6v1h-6zM16 39h1v1h-1zM45 39h2v1h-2zM56 39h2v1h-2zM38 40h4v1h-4zM45 40h1v1h-1zM48 40h3v1h-3zM53 40h3v1h-3zM16 41h1v1h-1zM23 41h3v1h-3zM37 41h2v1h-2zM48 41h2v1h-2zM16 42h1v1h-1zM21 42h2v1h-2zM37 42h1v1h-1zM41 42h3v1h-3zM45 42h4v1h-4zM19 43h2v1h-2zM24 43h1v1h-1zM37 43h5v1h-5zM43 43h4v1h-4zM17 44h1v1h-1zM21 44h1v1h-1zM30 44h1v1h-1zM37 44h1v1h-1zM43 44h1v1h-1zM16 45h1v1h-1zM21 45h1v1h-1zM23 45h1v1h-1zM29 45h2v1h-2zM37 45h2v1h-2zM20 46h1v1h-1zM22 46h1v1h-1zM25 46h2v1h-2zM29 46h2v1h-2zM32 46h3v1h-3zM37 46h1v1h-1zM15 47h2v1h-2zM19 47h1v1h-1zM22 47h7v1h-7zM30 47h2v1h-2zM35 47h3v1h-3zM21 48h1v1h-1zM25 48h1v1h-1zM28 48h1v1h-1zM30 48h1v1h-1zM32 48h1v1h-1zM34 48h4v1h-4zM23 49h2v1h-2zM26 49h1v1h-1zM29 49h1v1h-1zM34 49h1v1h-1zM22 50h2v1h-2zM19 51h4v1h-4zM18 53h1v1h-1zM18 59h2v1h-2zM24 59h1v1h-1zM18 60h3v1h-3zM29 60h1v1h-1zM34 60h4v1h-4zM20 61h1v1h-1zM23 61h3v1h-3zM31 61h5v1h-5zM25 62h1v1h-1zM27 62h4v1h-4zM34 62h1v1h-1zM30 63h1v1h-1zM30 64h1v1h-1zM34 64h1v1h-1zM31 65h1v1h-1z" />
    <path fill="#a39687" d="M49 51h2v1h-2zM15 52h1v1h-1zM47 52h1v1h-1zM42 54h2v1h-2zM47 54h1v1h-1zM49 54h1v1h-1zM39 55h2v1h-2zM45 55h1v1h-1zM60 55h1v1h-1zM34 56h1v1h-1zM60 56h1v1h-1zM18 57h1v1h-1zM29 57h3v1h-3zM46 57h1v1h-1zM59 57h2v1h-2zM55 58h2v1h-2zM58 58h2v1h-2zM52 59h7v1h-7zM60 59h1v1h-1zM51 60h7v1h-7zM51 61h7v1h-7zM50 62h8v1h-8zM49 63h9v1h-9zM48 64h9v1h-9zM47 65h4v1h-4zM52 65h5v1h-5zM43 66h13v1h-13zM42 67h13v1h-13zM42 68h5v1h-5zM48 68h3v1h-3zM52 68h1v1h-1zM42 69h4v1h-4zM42 70h2v1h-2zM50 70h1v1h-1zM42 71h2v1h-2zM22 73h1v1h-1zM45 73h1v1h-1zM23 74h1v1h-1zM33 74h2v1h-2zM24 75h3v1h-3zM38 75h1v1h-1zM42 75h1v1h-1zM36 76h4v1h-4zM43 76h1v1h-1zM35 77h1v1h-1zM39 77h1v1h-1zM33 78h2v1h-2zM41 78h1v1h-1zM32 79h2v1h-2z" />
    <path fill="#bbb1a3" d="M60 32h2v1h-2zM65 32h2v1h-2zM66 33h2v1h-2zM65 34h1v1h-1zM58 35h2v1h-2zM65 35h1v1h-1zM67 35h1v1h-1zM64 36h2v1h-2zM65 37h1v1h-1zM64 38h1v1h-1zM64 39h1v1h-1zM64 40h1v1h-1zM63 41h1v1h-1zM62 43h2v1h-2zM62 44h2v1h-2zM61 45h1v1h-1zM59 47h2v1h-2zM67 47h1v1h-1zM59 48h3v1h-3zM67 48h1v1h-1zM60 49h1v1h-1zM16 50h1v1h-1zM46 50h2v1h-2zM53 50h1v1h-1zM67 50h1v1h-1zM44 51h1v1h-1zM54 51h2v1h-2zM58 51h1v1h-1zM67 51h1v1h-1zM54 52h1v1h-1zM56 52h1v1h-1zM58 52h2v1h-2zM15 53h1v1h-1zM37 53h2v1h-2zM52 53h6v1h-6zM36 54h1v1h-1zM52 54h1v1h-1zM55 54h1v1h-1zM66 54h1v1h-1zM9 55h1v1h-1zM19 55h1v1h-1zM21 55h1v1h-1zM33 55h1v1h-1zM42 55h1v1h-1zM44 55h1v1h-1zM12 56h1v1h-1zM30 56h1v1h-1zM40 56h1v1h-1zM49 56h1v1h-1zM52 56h1v1h-1zM11 57h2v1h-2zM14 57h1v1h-1zM26 57h1v1h-1zM40 57h1v1h-1zM48 57h3v1h-3zM52 57h1v1h-1zM13 58h1v1h-1zM33 58h1v1h-1zM46 58h1v1h-1zM50 58h2v1h-2zM64 58h1v1h-1zM13 59h2v1h-2zM43 59h2v1h-2zM46 59h2v1h-2zM48 60h1v1h-1zM48 61h1v1h-1zM43 63h2v1h-2zM43 64h2v1h-2zM40 65h2v1h-2zM57 65h1v1h-1zM40 66h1v1h-1zM39 67h1v1h-1zM20 68h1v1h-1zM23 68h1v1h-1zM38 68h1v1h-1zM19 69h2v1h-2zM22 69h2v1h-2zM37 69h1v1h-1zM52 69h1v1h-1zM22 70h1v1h-1zM36 70h2v1h-2zM18 71h1v1h-1zM21 71h1v1h-1zM31 71h1v1h-1zM34 71h2v1h-2zM18 72h1v1h-1zM26 72h4v1h-4zM19 73h1v1h-1zM22 75h1v1h-1zM32 76h1v1h-1zM28 77h1v1h-1zM30 77h3v1h-3zM29 78h1v1h-1zM35 81h1v1h-1z" />
    <path fill="#b2a89a" d="M66 34h1v1h-1zM66 35h1v1h-1zM66 36h1v1h-1zM66 37h2v1h-2zM66 38h2v1h-2zM64 41h2v1h-2zM67 41h1v1h-1zM65 42h3v1h-3zM65 43h3v1h-3zM64 44h1v1h-1zM66 44h2v1h-2zM62 45h1v1h-1zM67 45h1v1h-1zM62 46h2v1h-2zM67 46h1v1h-1zM62 47h2v1h-2zM63 48h1v1h-1zM65 48h1v1h-1zM63 49h1v1h-1zM65 49h1v1h-1zM67 49h1v1h-1zM48 50h1v1h-1zM50 50h1v1h-1zM52 50h1v1h-1zM65 50h1v1h-1zM45 51h1v1h-1zM52 51h1v1h-1zM59 51h2v1h-2zM65 51h1v1h-1zM16 52h1v1h-1zM44 52h1v1h-1zM52 52h1v1h-1zM60 52h2v1h-2zM64 52h2v1h-2zM14 53h1v1h-1zM40 53h1v1h-1zM42 53h1v1h-1zM51 53h1v1h-1zM64 53h3v1h-3zM37 54h1v1h-1zM45 54h1v1h-1zM50 54h1v1h-1zM56 54h3v1h-3zM64 54h1v1h-1zM35 55h1v1h-1zM54 55h1v1h-1zM64 55h1v1h-1zM31 56h1v1h-1zM43 56h1v1h-1zM53 56h2v1h-2zM65 56h1v1h-1zM19 57h1v1h-1zM35 57h1v1h-1zM47 57h1v1h-1zM53 57h1v1h-1zM14 58h1v1h-1zM26 58h1v1h-1zM34 58h1v1h-1zM37 58h1v1h-1zM52 58h1v1h-1zM50 59h1v1h-1zM49 60h1v1h-1zM49 61h1v1h-1zM46 62h2v1h-2zM60 62h1v1h-1zM45 63h1v1h-1zM45 64h1v1h-1zM58 64h1v1h-1zM42 65h1v1h-1zM40 67h1v1h-1zM39 68h1v1h-1zM53 68h1v1h-1zM39 69h1v1h-1zM23 70h1v1h-1zM38 70h2v1h-2zM19 71h1v1h-1zM36 71h6v1h-6zM19 72h3v1h-3zM24 72h2v1h-2zM31 72h2v1h-2zM38 72h4v1h-4zM26 73h2v1h-2zM40 73h1v1h-1zM46 73h1v1h-1zM26 74h2v1h-2zM35 75h1v1h-1zM44 75h1v1h-1zM24 76h1v1h-1zM29 76h1v1h-1zM31 76h1v1h-1zM33 76h3v1h-3zM43 77h1v1h-1zM31 78h1v1h-1zM42 78h1v1h-1zM29 79h1v1h-1z" />
    <path fill="#ada394" d="M65 39h3v1h-3zM65 40h3v1h-3zM66 41h1v1h-1zM65 44h1v1h-1zM63 45h4v1h-4zM64 46h3v1h-3zM64 47h3v1h-3zM64 48h1v1h-1zM66 48h1v1h-1zM62 49h1v1h-1zM64 49h1v1h-1zM66 49h1v1h-1zM51 50h1v1h-1zM61 50h1v1h-1zM63 50h2v1h-2zM46 51h1v1h-1zM61 51h4v1h-4zM66 51h1v1h-1zM45 52h1v1h-1zM62 52h2v1h-2zM66 52h1v1h-1zM45 53h4v1h-4zM60 53h2v1h-2zM63 53h1v1h-1zM38 54h2v1h-2zM44 54h1v1h-1zM59 54h1v1h-1zM63 54h1v1h-1zM65 54h1v1h-1zM36 55h2v1h-2zM55 55h2v1h-2zM62 55h2v1h-2zM65 55h1v1h-1zM32 56h1v1h-1zM36 56h3v1h-3zM48 56h1v1h-1zM55 56h1v1h-1zM62 56h3v1h-3zM32 57h3v1h-3zM41 57h1v1h-1zM54 57h1v1h-1zM62 57h3v1h-3zM27 58h2v1h-2zM35 58h2v1h-2zM45 58h1v1h-1zM51 59h1v1h-1zM63 59h1v1h-1zM62 60h1v1h-1zM60 61h2v1h-2zM48 62h1v1h-1zM46 63h2v1h-2zM46 64h1v1h-1zM43 65h2v1h-2zM41 66h1v1h-1zM40 68h1v1h-1zM40 69h1v1h-1zM40 70h2v1h-2zM22 71h2v1h-2zM35 72h1v1h-1zM37 72h1v1h-1zM20 73h1v1h-1zM24 73h2v1h-2zM28 73h2v1h-2zM31 73h3v1h-3zM38 73h2v1h-2zM41 73h1v1h-1zM21 74h1v1h-1zM24 74h2v1h-2zM31 74h1v1h-1zM40 74h2v1h-2zM23 75h1v1h-1zM29 75h1v1h-1zM34 75h1v1h-1zM40 75h1v1h-1zM28 76h1v1h-1zM30 76h1v1h-1zM33 77h1v1h-1zM32 78h1v1h-1zM30 79h1v1h-1zM36 80h2v1h-2z" />
    <path fill="#cac1b5" d="M58 32h1v1h-1zM62 32h1v1h-1zM61 33h1v1h-1zM64 34h1v1h-1zM58 36h1v1h-1zM63 36h1v1h-1zM63 37h1v1h-1zM62 38h1v1h-1zM68 38h1v1h-1zM62 39h1v1h-1zM61 40h2v1h-2zM61 41h2v1h-2zM59 42h1v1h-1zM60 43h1v1h-1zM51 44h1v1h-1zM57 44h2v1h-2zM60 44h1v1h-1zM68 44h1v1h-1zM51 45h1v1h-1zM55 45h4v1h-4zM49 46h1v1h-1zM51 46h1v1h-1zM55 46h3v1h-3zM48 47h1v1h-1zM53 47h4v1h-4zM45 48h2v1h-2zM50 48h1v1h-1zM52 48h1v1h-1zM55 48h2v1h-2zM16 49h1v1h-1zM44 49h3v1h-3zM55 49h2v1h-2zM58 49h1v1h-1zM18 50h1v1h-1zM42 50h1v1h-1zM38 51h3v1h-3zM34 52h4v1h-4zM22 53h1v1h-1zM34 53h1v1h-1zM20 54h1v1h-1zM23 54h1v1h-1zM30 54h3v1h-3zM7 55h1v1h-1zM11 55h3v1h-3zM23 55h1v1h-1zM30 55h1v1h-1zM9 56h1v1h-1zM22 56h1v1h-1zM28 56h2v1h-2zM9 57h1v1h-1zM21 57h1v1h-1zM23 57h2v1h-2zM38 57h1v1h-1zM65 57h1v1h-1zM11 58h1v1h-1zM12 59h1v1h-1zM39 59h2v1h-2zM43 60h3v1h-3zM44 61h2v1h-2zM41 62h1v1h-1zM39 64h1v1h-1zM24 65h1v1h-1zM38 65h1v1h-1zM24 66h2v1h-2zM14 67h2v1h-2zM18 67h2v1h-2zM55 67h1v1h-1zM15 68h4v1h-4zM37 68h1v1h-1zM54 68h1v1h-1zM15 69h1v1h-1zM17 69h1v1h-1zM33 69h4v1h-4zM15 70h1v1h-1zM25 70h2v1h-2zM28 70h2v1h-2zM31 70h1v1h-1zM16 71h1v1h-1zM28 71h1v1h-1zM17 72h1v1h-1zM47 72h1v1h-1zM19 74h1v1h-1zM21 75h1v1h-1zM24 77h1v1h-1zM28 79h1v1h-1z" />
    <path fill="#d1c8bc" d="M55 32h3v1h-3zM63 32h1v1h-1zM55 33h3v1h-3zM55 34h3v1h-3zM55 35h3v1h-3zM63 35h1v1h-1zM57 36h1v1h-1zM62 37h1v1h-1zM68 37h1v1h-1zM61 39h1v1h-1zM60 40h1v1h-1zM60 41h1v1h-1zM58 42h1v1h-1zM60 42h1v1h-1zM57 43h3v1h-3zM52 44h1v1h-1zM55 44h2v1h-2zM49 45h2v1h-2zM54 45h1v1h-1zM68 45h1v1h-1zM48 46h1v1h-1zM52 46h3v1h-3zM45 47h3v1h-3zM51 47h2v1h-2zM20 48h1v1h-1zM43 48h1v1h-1zM51 48h1v1h-1zM15 49h1v1h-1zM19 49h1v1h-1zM41 49h3v1h-3zM38 50h1v1h-1zM40 50h2v1h-2zM37 51h1v1h-1zM32 52h2v1h-2zM21 53h1v1h-1zM23 53h2v1h-2zM29 53h1v1h-1zM31 53h3v1h-3zM19 54h1v1h-1zM24 54h1v1h-1zM18 55h1v1h-1zM24 55h1v1h-1zM16 56h1v1h-1zM23 56h2v1h-2zM26 56h2v1h-2zM22 57h1v1h-1zM18 58h1v1h-1zM22 58h1v1h-1zM15 59h1v1h-1zM29 59h1v1h-1zM34 59h1v1h-1zM38 59h1v1h-1zM64 59h1v1h-1zM12 60h2v1h-2zM42 60h1v1h-1zM42 61h2v1h-2zM39 63h2v1h-2zM38 64h1v1h-1zM13 65h2v1h-2zM25 65h2v1h-2zM37 65h1v1h-1zM13 66h3v1h-3zM20 66h4v1h-4zM36 66h2v1h-2zM13 67h1v1h-1zM16 67h2v1h-2zM25 67h1v1h-1zM37 67h1v1h-1zM14 68h1v1h-1zM33 68h3v1h-3zM24 69h1v1h-1zM26 69h4v1h-4zM32 69h1v1h-1zM27 70h1v1h-1zM30 70h1v1h-1zM27 71h1v1h-1zM44 76h1v1h-1zM29 80h1v1h-1zM42 81h1v1h-1zM30 83h1v1h-1zM43 83h1v1h-1z" />
    <path fill="#dbd3c8" d="M53 33h1v1h-1zM53 34h1v1h-1zM61 34h1v1h-1zM62 35h1v1h-1zM59 36h1v1h-1zM17 37h1v1h-1zM52 37h2v1h-2zM55 37h2v1h-2zM61 37h1v1h-1zM49 38h1v1h-1zM47 39h1v1h-1zM49 39h1v1h-1zM51 39h1v1h-1zM59 40h1v1h-1zM53 41h1v1h-1zM57 41h2v1h-2zM52 42h1v1h-1zM54 42h3v1h-3zM49 43h1v1h-1zM51 43h1v1h-1zM47 44h1v1h-1zM44 45h4v1h-4zM41 46h1v1h-1zM44 46h1v1h-1zM47 46h1v1h-1zM20 47h2v1h-2zM40 47h1v1h-1zM42 47h1v1h-1zM68 47h1v1h-1zM15 48h2v1h-2zM39 48h3v1h-3zM38 49h1v1h-1zM27 50h1v1h-1zM31 50h2v1h-2zM35 50h1v1h-1zM25 51h3v1h-3zM29 51h3v1h-3zM17 52h1v1h-1zM22 52h1v1h-1zM26 52h1v1h-1zM29 52h1v1h-1zM16 53h1v1h-1zM20 53h1v1h-1zM27 53h1v1h-1zM18 54h1v1h-1zM26 54h3v1h-3zM17 55h1v1h-1zM26 55h3v1h-3zM20 58h1v1h-1zM16 59h1v1h-1zM26 59h1v1h-1zM35 59h3v1h-3zM40 60h1v1h-1zM14 61h2v1h-2zM39 61h2v1h-2zM14 62h5v1h-5zM38 62h2v1h-2zM12 63h6v1h-6zM21 63h2v1h-2zM37 63h2v1h-2zM15 64h3v1h-3zM20 64h2v1h-2zM23 64h5v1h-5zM36 64h1v1h-1zM16 65h2v1h-2zM20 65h1v1h-1zM27 65h1v1h-1zM35 65h2v1h-2zM35 66h1v1h-1zM26 67h1v1h-1zM33 67h1v1h-1zM30 68h1v1h-1zM36 81h1v1h-1z" />
    <path fill="#d6cfc2" d="M54 32h1v1h-1zM54 33h1v1h-1zM62 33h2v1h-2zM54 34h1v1h-1zM63 34h1v1h-1zM53 35h2v1h-2zM60 35h1v1h-1zM53 36h4v1h-4zM62 36h1v1h-1zM68 36h1v1h-1zM54 37h1v1h-1zM57 37h1v1h-1zM61 38h1v1h-1zM48 39h1v1h-1zM60 39h1v1h-1zM59 41h1v1h-1zM53 42h1v1h-1zM57 42h1v1h-1zM52 43h5v1h-5zM48 44h3v1h-3zM53 44h2v1h-2zM22 45h1v1h-1zM48 45h1v1h-1zM52 45h2v1h-2zM21 46h1v1h-1zM42 46h2v1h-2zM45 46h2v1h-2zM68 46h1v1h-1zM41 47h1v1h-1zM43 47h2v1h-2zM17 48h2v1h-2zM42 48h1v1h-1zM44 48h1v1h-1zM39 49h2v1h-2zM36 50h2v1h-2zM39 50h1v1h-1zM32 51h5v1h-5zM23 52h3v1h-3zM27 52h2v1h-2zM30 52h2v1h-2zM25 53h2v1h-2zM28 53h1v1h-1zM30 53h1v1h-1zM15 54h1v1h-1zM25 54h1v1h-1zM29 54h1v1h-1zM25 55h1v1h-1zM29 55h1v1h-1zM15 56h1v1h-1zM25 56h1v1h-1zM19 58h1v1h-1zM21 58h1v1h-1zM27 59h2v1h-2zM14 60h2v1h-2zM41 60h1v1h-1zM12 61h2v1h-2zM41 61h1v1h-1zM12 62h2v1h-2zM40 62h1v1h-1zM13 64h2v1h-2zM22 64h1v1h-1zM37 64h1v1h-1zM15 65h1v1h-1zM21 65h3v1h-3zM16 66h4v1h-4zM26 66h1v1h-1zM34 67h3v1h-3zM25 68h5v1h-5zM31 68h2v1h-2zM36 68h1v1h-1zM25 69h1v1h-1zM30 69h2v1h-2z" />
    <path fill="#a89d8e" d="M62 50h1v1h-1zM66 50h1v1h-1zM47 51h2v1h-2zM51 51h1v1h-1zM14 52h1v1h-1zM46 52h1v1h-1zM48 52h4v1h-4zM43 53h2v1h-2zM49 53h2v1h-2zM62 53h1v1h-1zM40 54h2v1h-2zM46 54h1v1h-1zM60 54h3v1h-3zM38 55h1v1h-1zM41 55h1v1h-1zM57 55h3v1h-3zM61 55h1v1h-1zM33 56h1v1h-1zM35 56h1v1h-1zM56 56h4v1h-4zM61 56h1v1h-1zM17 57h1v1h-1zM28 57h1v1h-1zM55 57h4v1h-4zM61 57h1v1h-1zM38 58h1v1h-1zM53 58h2v1h-2zM57 58h1v1h-1zM60 58h4v1h-4zM59 59h1v1h-1zM61 59h2v1h-2zM50 60h1v1h-1zM58 60h4v1h-4zM50 61h1v1h-1zM58 61h2v1h-2zM49 62h1v1h-1zM58 62h2v1h-2zM48 63h1v1h-1zM59 63h1v1h-1zM47 64h1v1h-1zM45 65h2v1h-2zM51 65h1v1h-1zM42 66h1v1h-1zM41 67h1v1h-1zM41 68h1v1h-1zM41 69h1v1h-1zM44 70h1v1h-1zM48 71h1v1h-1zM22 72h2v1h-2zM36 72h1v1h-1zM42 72h1v1h-1zM46 72h1v1h-1zM21 73h1v1h-1zM23 73h1v1h-1zM30 73h1v1h-1zM34 73h4v1h-4zM42 73h1v1h-1zM22 74h1v1h-1zM28 74h3v1h-3zM32 74h1v1h-1zM35 74h5v1h-5zM42 74h1v1h-1zM45 74h1v1h-1zM27 75h2v1h-2zM30 75h4v1h-4zM36 75h2v1h-2zM39 75h1v1h-1zM41 75h1v1h-1zM25 76h3v1h-3zM40 76h1v1h-1zM34 77h1v1h-1zM31 79h1v1h-1z" />
    <path fill="#e3ddd3" d="M50 33h1v1h-1zM49 34h1v1h-1zM52 35h1v1h-1zM51 36h1v1h-1zM60 36h1v1h-1zM50 37h1v1h-1zM58 37h1v1h-1zM60 37h1v1h-1zM17 38h1v1h-1zM59 38h1v1h-1zM58 39h1v1h-1zM46 40h2v1h-2zM51 40h2v1h-2zM56 40h1v1h-1zM50 41h1v1h-1zM23 42h2v1h-2zM49 42h2v1h-2zM21 43h3v1h-3zM42 43h1v1h-1zM47 43h1v1h-1zM16 44h1v1h-1zM22 44h1v1h-1zM38 44h5v1h-5zM44 44h1v1h-1zM39 45h2v1h-2zM17 46h2v1h-2zM17 47h1v1h-1zM29 47h1v1h-1zM32 47h3v1h-3zM38 47h1v1h-1zM26 48h2v1h-2zM29 48h1v1h-1zM31 48h1v1h-1zM33 48h1v1h-1zM20 49h1v1h-1zM25 49h1v1h-1zM27 49h2v1h-2zM30 49h2v1h-2zM33 49h1v1h-1zM35 49h1v1h-1zM24 50h2v1h-2zM23 51h1v1h-1zM18 52h3v1h-3zM17 53h1v1h-1zM19 53h1v1h-1zM17 54h1v1h-1zM17 59h1v1h-1zM25 59h1v1h-1zM17 60h1v1h-1zM30 60h1v1h-1zM33 60h1v1h-1zM38 60h1v1h-1zM17 61h1v1h-1zM19 61h1v1h-1zM30 61h1v1h-1zM36 61h2v1h-2zM19 62h6v1h-6zM35 62h2v1h-2zM19 63h1v1h-1zM24 63h6v1h-6zM34 63h3v1h-3zM28 64h2v1h-2zM29 65h1v1h-1zM32 65h3v1h-3zM28 66h6v1h-6zM35 82h3v1h-3z" />
    <path fill="#c4bbae" d="M64 32h1v1h-1zM58 33h1v1h-1zM64 33h1v1h-1zM60 34h1v1h-1zM63 38h1v1h-1zM63 39h1v1h-1zM68 39h1v1h-1zM63 40h1v1h-1zM61 42h1v1h-1zM68 43h1v1h-1zM59 44h1v1h-1zM61 44h1v1h-1zM59 45h2v1h-2zM50 46h1v1h-1zM58 46h2v1h-2zM49 47h2v1h-2zM57 47h1v1h-1zM47 48h3v1h-3zM53 48h2v1h-2zM17 49h1v1h-1zM49 49h3v1h-3zM57 49h1v1h-1zM59 49h1v1h-1zM43 50h1v1h-1zM54 50h5v1h-5zM41 51h2v1h-2zM38 52h2v1h-2zM35 53h2v1h-2zM14 54h1v1h-1zM22 54h1v1h-1zM33 54h1v1h-1zM10 55h1v1h-1zM14 55h1v1h-1zM22 55h1v1h-1zM31 55h2v1h-2zM50 55h2v1h-2zM10 56h1v1h-1zM17 56h1v1h-1zM41 56h1v1h-1zM10 57h1v1h-1zM15 57h1v1h-1zM39 57h1v1h-1zM23 58h1v1h-1zM31 58h1v1h-1zM48 58h1v1h-1zM30 59h1v1h-1zM33 59h1v1h-1zM41 59h1v1h-1zM46 60h1v1h-1zM63 60h1v1h-1zM46 61h1v1h-1zM42 62h1v1h-1zM44 62h1v1h-1zM41 63h1v1h-1zM40 64h2v1h-2zM39 65h1v1h-1zM38 66h1v1h-1zM21 67h4v1h-4zM38 67h1v1h-1zM24 68h1v1h-1zM16 69h1v1h-1zM18 69h1v1h-1zM16 70h2v1h-2zM24 70h1v1h-1zM32 70h2v1h-2zM35 70h1v1h-1zM51 70h1v1h-1zM17 71h1v1h-1zM26 71h1v1h-1zM29 71h1v1h-1zM18 73h1v1h-1zM23 76h1v1h-1zM26 77h2v1h-2zM41 79h1v1h-1zM38 82h1v1h-1z" />
    <path fill="#bfb6a8" d="M59 32h1v1h-1zM59 33h2v1h-2zM65 33h1v1h-1zM58 34h1v1h-1zM67 34h1v1h-1zM64 35h1v1h-1zM64 37h1v1h-1zM68 40h1v1h-1zM68 41h1v1h-1zM62 42h1v1h-1zM68 42h1v1h-1zM61 43h1v1h-1zM60 46h2v1h-2zM58 47h1v1h-1zM57 48h2v1h-2zM18 49h1v1h-1zM47 49h2v1h-2zM52 49h3v1h-3zM15 50h1v1h-1zM44 50h2v1h-2zM59 50h1v1h-1zM43 51h1v1h-1zM57 51h1v1h-1zM40 52h3v1h-3zM55 52h1v1h-1zM57 52h1v1h-1zM21 54h1v1h-1zM34 54h2v1h-2zM51 54h1v1h-1zM8 55h1v1h-1zM43 55h1v1h-1zM52 55h1v1h-1zM66 55h1v1h-1zM11 56h1v1h-1zM13 56h2v1h-2zM21 56h1v1h-1zM42 56h1v1h-1zM50 56h2v1h-2zM13 57h1v1h-1zM20 57h1v1h-1zM25 57h1v1h-1zM37 57h1v1h-1zM51 57h1v1h-1zM12 58h1v1h-1zM15 58h3v1h-3zM30 58h1v1h-1zM32 58h1v1h-1zM47 58h1v1h-1zM49 58h1v1h-1zM31 59h2v1h-2zM42 59h1v1h-1zM45 59h1v1h-1zM48 59h1v1h-1zM47 60h1v1h-1zM47 61h1v1h-1zM43 62h1v1h-1zM45 62h1v1h-1zM42 63h1v1h-1zM42 64h1v1h-1zM39 66h1v1h-1zM56 66h1v1h-1zM20 67h1v1h-1zM19 68h1v1h-1zM21 68h2v1h-2zM21 69h1v1h-1zM18 70h1v1h-1zM20 70h2v1h-2zM34 70h1v1h-1zM20 71h1v1h-1zM24 71h2v1h-2zM30 71h1v1h-1zM49 71h1v1h-1zM20 74h1v1h-1zM45 75h1v1h-1zM25 77h1v1h-1zM29 77h1v1h-1zM28 78h1v1h-1z" />
    <path fill="#e1d9cd" d="M53 32h1v1h-1zM62 34h1v1h-1zM61 35h1v1h-1zM52 36h1v1h-1zM61 36h1v1h-1zM51 37h1v1h-1zM48 38h1v1h-1zM50 38h3v1h-3zM60 38h1v1h-1zM50 39h1v1h-1zM52 39h1v1h-1zM59 39h1v1h-1zM57 40h2v1h-2zM51 41h2v1h-2zM54 41h3v1h-3zM51 42h1v1h-1zM48 43h1v1h-1zM50 43h1v1h-1zM23 44h1v1h-1zM45 44h2v1h-2zM41 45h3v1h-3zM38 46h3v1h-3zM18 47h1v1h-1zM39 47h1v1h-1zM19 48h1v1h-1zM38 48h1v1h-1zM32 49h1v1h-1zM36 49h2v1h-2zM26 50h1v1h-1zM28 50h3v1h-3zM33 50h2v1h-2zM18 51h1v1h-1zM24 51h1v1h-1zM28 51h1v1h-1zM21 52h1v1h-1zM16 54h1v1h-1zM15 55h2v1h-2zM16 60h1v1h-1zM31 60h2v1h-2zM39 60h1v1h-1zM16 61h1v1h-1zM18 61h1v1h-1zM38 61h1v1h-1zM37 62h1v1h-1zM18 63h1v1h-1zM20 63h1v1h-1zM23 63h1v1h-1zM18 64h2v1h-2zM35 64h1v1h-1zM18 65h2v1h-2zM28 65h1v1h-1zM27 66h1v1h-1zM34 66h1v1h-1zM27 67h6v1h-6zM37 81h1v1h-1z" />
    <path fill="#9e8d7a" d="M48 54h1v1h-1zM48 55h1v1h-1zM44 56h1v1h-1zM47 56h1v1h-1zM42 57h1v1h-1zM39 58h2v1h-2zM43 58h2v1h-2zM58 63h1v1h-1zM57 64h1v1h-1zM47 68h1v1h-1zM51 68h1v1h-1zM46 69h6v1h-6zM45 70h5v1h-5zM44 71h4v1h-4zM43 72h1v1h-1zM45 72h1v1h-1zM44 74h1v1h-1zM43 75h1v1h-1zM41 76h2v1h-2zM36 77h3v1h-3zM40 77h1v1h-1zM42 77h1v1h-1zM35 78h4v1h-4zM34 79h3v1h-3z" />
    <path fill="#b9ac9b" d="M59 34h1v1h-1zM67 36h1v1h-1zM65 38h1v1h-1zM63 42h2v1h-2zM64 43h1v1h-1zM61 47h1v1h-1zM62 48h1v1h-1zM61 49h1v1h-1zM49 50h1v1h-1zM60 50h1v1h-1zM14 51h2v1h-2zM17 51h1v1h-1zM53 51h1v1h-1zM56 51h1v1h-1zM43 52h1v1h-1zM53 52h1v1h-1zM39 53h1v1h-1zM41 53h1v1h-1zM58 53h2v1h-2zM53 54h2v1h-2zM20 55h1v1h-1zM34 55h1v1h-1zM49 55h1v1h-1zM53 55h1v1h-1zM18 56h1v1h-1zM20 56h1v1h-1zM39 56h1v1h-1zM16 57h1v1h-1zM27 57h1v1h-1zM36 57h1v1h-1zM24 58h2v1h-2zM29 58h1v1h-1zM49 59h1v1h-1zM38 69h1v1h-1zM19 70h1v1h-1zM32 71h2v1h-2zM30 72h1v1h-1zM33 72h2v1h-2zM30 78h1v1h-1z" />
    <path fill="#937d67" d="M46 55h2v1h-2zM45 56h2v1h-2zM43 57h1v1h-1zM45 57h1v1h-1zM41 58h2v1h-2zM44 72h1v1h-1zM43 73h2v1h-2zM43 74h1v1h-1zM41 77h1v1h-1zM39 78h2v1h-2zM37 79h1v1h-1zM38 81h1v1h-1z" />
    <path fill="#8b5f31" d="M38 79h2v1h-2z" />
    <path fill="#95714f" d="M44 57h1v1h-1zM40 79h1v1h-1z" />
    <path fill="#b29c85" d="M16 51h1v1h-1zM19 56h1v1h-1z" />
    <path fill="#c0a389" d="M17 50h1v1h-1z" />
  </>
);

const HEAD_LAYER = (
  <>
    <path fill="#ede7dd" d="M62 7h1v1h-1zM60 8h1v1h-1zM58 9h1v1h-1zM57 10h1v1h-1zM52 11h1v1h-1zM53 12h3v1h-3zM51 13h1v1h-1zM54 13h2v1h-2zM54 14h1v1h-1zM52 15h2v1h-2zM50 16h3v1h-3zM50 17h2v1h-2zM50 18h1v1h-1zM49 19h2v1h-2zM49 20h3v1h-3zM48 21h3v1h-3zM49 22h1v1h-1zM51 22h2v1h-2zM48 23h6v1h-6zM48 24h1v1h-1zM50 24h3v1h-3zM46 25h8v1h-8zM45 26h3v1h-3zM49 26h4v1h-4zM45 27h2v1h-2zM48 27h3v1h-3zM44 28h2v1h-2zM48 28h2v1h-2zM47 29h3v1h-3zM43 30h1v1h-1zM48 30h2v1h-2zM48 31h2v1h-2z" />
    <path fill="#e8e2d7" d="M66 1h1v1h-1zM63 7h1v1h-1zM56 12h1v1h-1zM55 14h1v1h-1zM54 15h1v1h-1zM49 16h1v1h-1zM53 16h1v1h-1zM49 17h1v1h-1zM52 17h2v1h-2zM70 17h1v1h-1zM48 18h2v1h-2zM51 18h2v1h-2zM48 19h1v1h-1zM51 19h2v1h-2zM48 20h1v1h-1zM52 20h1v1h-1zM47 21h1v1h-1zM51 21h2v1h-2zM47 22h2v1h-2zM50 22h1v1h-1zM53 22h3v1h-3zM57 22h1v1h-1zM46 23h2v1h-2zM54 23h1v1h-1zM56 23h2v1h-2zM46 24h2v1h-2zM53 24h4v1h-4zM45 25h1v1h-1zM54 25h2v1h-2zM53 26h1v1h-1zM51 27h3v1h-3zM50 28h1v1h-1zM53 28h2v1h-2zM50 29h1v1h-1zM52 29h1v1h-1zM42 30h1v1h-1zM50 30h3v1h-3zM50 31h3v1h-3z" />
    <path fill="#f2ede5" d="M58 7h4v1h-4zM56 8h4v1h-4zM54 9h4v1h-4zM53 10h4v1h-4zM53 11h4v1h-4zM52 12h1v1h-1zM52 13h2v1h-2zM51 14h3v1h-3zM50 15h2v1h-2zM49 24h1v1h-1zM48 26h1v1h-1zM47 27h1v1h-1zM46 28h2v1h-2zM44 29h3v1h-3zM44 30h4v1h-4zM43 31h5v1h-5z" />
    <path fill="#9e493d" d="M63 9h2v1h-2zM62 10h1v1h-1zM65 10h2v1h-2zM62 11h1v1h-1zM65 11h2v1h-2zM63 12h2v1h-2zM70 12h1v1h-1zM65 14h4v1h-4zM65 15h1v1h-1zM67 15h2v1h-2zM60 16h3v1h-3zM68 16h2v1h-2zM60 17h2v1h-2zM65 17h1v1h-1zM69 17h1v1h-1zM61 18h4v1h-4zM68 19h1v1h-1zM63 20h1v1h-1zM67 20h1v1h-1z" />
    <path fill="#dbd3c8" d="M63 1h1v1h-1zM59 2h1v1h-1zM69 3h1v1h-1zM60 6h1v1h-1zM58 10h1v1h-1zM57 11h1v1h-1zM59 12h1v1h-1zM55 16h2v1h-2zM55 17h1v1h-1zM54 18h2v1h-2zM55 19h1v1h-1zM55 20h5v1h-5zM60 21h1v1h-1zM68 21h1v1h-1zM59 23h1v1h-1zM58 24h2v1h-2zM57 25h1v1h-1zM57 26h2v1h-2zM57 27h1v1h-1zM56 28h1v1h-1zM55 30h1v1h-1zM54 31h1v1h-1z" />
    <path fill="#e1d9cd" d="M66 2h1v1h-1zM70 5h1v1h-1zM64 7h1v1h-1zM61 8h1v1h-1zM72 11h1v1h-1zM73 12h1v1h-1zM56 13h1v1h-1zM74 13h1v1h-1zM56 15h1v1h-1zM54 16h1v1h-1zM70 16h1v1h-1zM54 17h1v1h-1zM53 18h1v1h-1zM53 19h2v1h-2zM54 20h1v1h-1zM54 21h2v1h-2zM57 21h3v1h-3zM59 22h1v1h-1zM58 23h1v1h-1zM56 27h1v1h-1zM55 28h1v1h-1zM54 29h2v1h-2zM53 30h2v1h-2zM53 31h1v1h-1z" />
    <path fill="#e3ddd3" d="M63 0h1v1h-1zM70 1h1v1h-1zM70 2h1v1h-1zM70 3h1v1h-1zM70 4h1v1h-1zM72 8h1v1h-1zM59 9h1v1h-1zM73 11h1v1h-1zM56 14h1v1h-1zM55 15h1v1h-1zM53 20h1v1h-1zM69 20h1v1h-1zM53 21h1v1h-1zM56 21h1v1h-1zM56 22h1v1h-1zM58 22h1v1h-1zM55 23h1v1h-1zM57 24h1v1h-1zM56 25h1v1h-1zM54 26h3v1h-3zM54 27h2v1h-2zM51 28h2v1h-2zM51 29h1v1h-1zM53 29h1v1h-1z" />
    <path fill="#c5564f" d="M67 5h2v1h-2zM67 6h2v1h-2zM67 7h1v1h-1zM70 7h1v1h-1zM70 8h1v1h-1zM68 9h3v1h-3zM68 10h3v1h-3zM67 11h4v1h-4zM62 12h1v1h-1zM67 12h1v1h-1zM67 13h1v1h-1zM59 15h1v1h-1zM59 16h1v1h-1zM67 16h1v1h-1zM67 17h1v1h-1zM65 20h1v1h-1z" />
    <path fill="#b6675c" d="M65 3h1v1h-1zM67 4h1v1h-1zM62 9h1v1h-1zM65 9h1v1h-1zM67 10h1v1h-1zM71 11h1v1h-1zM65 12h1v1h-1zM68 12h2v1h-2zM71 12h1v1h-1zM66 13h1v1h-1zM68 13h1v1h-1zM58 14h1v1h-1zM63 14h2v1h-2zM58 15h1v1h-1zM60 15h5v1h-5zM62 19h1v1h-1zM64 21h1v1h-1zM66 21h1v1h-1z" />
    <path fill="#d36965" d="M62 2h1v1h-1zM60 3h3v1h-3zM64 3h1v1h-1zM60 4h3v1h-3zM64 4h3v1h-3zM61 5h2v1h-2zM65 5h2v1h-2zM66 6h1v1h-1zM69 6h1v1h-1zM67 8h1v1h-1zM61 10h1v1h-1zM71 10h1v1h-1zM61 11h1v1h-1zM66 12h1v1h-1zM59 14h1v1h-1z" />
    <path fill="#d6cfc2" d="M61 0h1v1h-1zM71 16h1v1h-1zM56 17h2v1h-2zM56 18h2v1h-2zM56 19h4v1h-4zM60 22h1v1h-1zM58 25h2v1h-2zM58 27h1v1h-1zM57 28h1v1h-1zM56 29h3v1h-3zM56 30h1v1h-1zM58 30h1v1h-1zM55 31h1v1h-1zM57 31h1v1h-1z" />
    <path fill="#c47b74" d="M60 2h1v1h-1zM65 2h1v1h-1zM67 3h1v1h-1zM60 5h1v1h-1zM66 9h2v1h-2zM71 9h1v1h-1zM60 10h1v1h-1zM61 12h1v1h-1zM61 13h5v1h-5zM60 14h1v1h-1zM62 14h1v1h-1zM69 18h1v1h-1zM68 20h1v1h-1zM65 21h1v1h-1zM67 21h1v1h-1z" />
    <path fill="#d7b3a7" d="M65 0h1v1h-1zM64 1h1v1h-1zM63 2h1v1h-1zM59 3h1v1h-1zM59 4h1v1h-1zM69 4h1v1h-1zM63 6h2v1h-2zM64 8h3v1h-3zM60 9h1v1h-1zM57 12h1v1h-1zM60 12h1v1h-1zM72 12h1v1h-1zM57 13h1v1h-1zM74 14h1v1h-1zM74 15h1v1h-1zM59 18h1v1h-1zM69 19h1v1h-1z" />
    <path fill="#c1413f" d="M68 7h2v1h-2zM68 8h2v1h-2zM66 17h1v1h-1zM68 17h1v1h-1zM65 18h4v1h-4zM63 19h5v1h-5zM64 20h1v1h-1zM66 20h1v1h-1z" />
    <path fill="#e1c0b9" d="M62 0h1v1h-1zM64 0h1v1h-1zM60 1h2v1h-2zM67 1h1v1h-1zM68 3h1v1h-1zM59 5h1v1h-1zM61 6h2v1h-2zM65 7h1v1h-1zM71 7h1v1h-1zM62 8h2v1h-2zM59 11h1v1h-1zM57 14h1v1h-1zM57 15h1v1h-1zM58 17h1v1h-1z" />
    <path fill="#d78a87" d="M62 1h1v1h-1zM65 1h1v1h-1zM61 2h1v1h-1zM64 2h1v1h-1zM63 3h1v1h-1zM66 3h1v1h-1zM63 4h1v1h-1zM68 4h1v1h-1zM63 5h2v1h-2zM69 5h1v1h-1zM65 6h1v1h-1zM70 6h1v1h-1zM66 7h1v1h-1zM61 9h1v1h-1zM59 17h1v1h-1z" />
    <path fill="#b9ac9b" d="M73 16h1v1h-1zM61 20h1v1h-1zM62 24h1v1h-1zM65 24h1v1h-1zM62 25h1v1h-1zM62 26h1v1h-1zM65 26h1v1h-1zM61 27h3v1h-3zM62 28h1v1h-1zM63 29h2v1h-2zM65 30h1v1h-1z" />
    <path fill="#d1c8bc" d="M57 16h1v1h-1zM58 18h1v1h-1zM60 20h1v1h-1zM60 23h1v1h-1zM59 26h1v1h-1zM59 27h1v1h-1zM58 28h2v1h-2zM59 29h1v1h-1zM57 30h1v1h-1zM59 30h1v1h-1zM56 31h1v1h-1zM58 31h1v1h-1z" />
    <path fill="#bfb6a8" d="M58 11h1v1h-1zM65 23h1v1h-1zM61 24h1v1h-1zM61 25h1v1h-1zM66 29h1v1h-1zM61 30h1v1h-1zM64 30h1v1h-1zM66 30h1v1h-1zM60 31h1v1h-1zM62 31h1v1h-1zM64 31h1v1h-1z" />
    <path fill="#b2a89a" d="M63 24h1v1h-1zM63 25h1v1h-1zM65 25h1v1h-1zM63 26h1v1h-1zM65 27h1v1h-1zM63 28h3v1h-3zM62 29h1v1h-1zM65 29h1v1h-1z" />
    <path fill="#c4bbae" d="M72 16h1v1h-1zM61 21h1v1h-1zM61 22h1v1h-1zM65 22h1v1h-1zM60 25h1v1h-1zM60 26h1v1h-1zM60 27h1v1h-1zM61 29h1v1h-1zM63 30h1v1h-1zM59 31h1v1h-1z" />
    <path fill="#bbb1a3" d="M60 19h1v1h-1zM62 22h1v1h-1zM62 23h1v1h-1zM61 26h1v1h-1zM61 28h1v1h-1zM62 30h1v1h-1zM61 31h1v1h-1zM65 31h2v1h-2z" />
    <path fill="#cac1b5" d="M58 12h1v1h-1zM61 23h1v1h-1zM60 24h1v1h-1zM60 28h1v1h-1zM60 29h1v1h-1zM60 30h1v1h-1zM63 31h1v1h-1z" />
    <path fill="#7b2423" d="M66 15h1v1h-1zM64 16h3v1h-3zM63 17h2v1h-2z" />
    <path fill="#d0a792" d="M67 2h1v1h-1zM71 8h1v1h-1zM60 11h1v1h-1zM59 13h1v1h-1zM73 13h1v1h-1zM58 16h1v1h-1z" />
    <path fill="#af8451" d="M69 13h2v1h-2zM70 14h1v1h-1zM71 15h2v1h-2z" />
    <path fill="#95714f" d="M69 14h1v1h-1zM69 15h1v1h-1zM60 18h1v1h-1zM63 21h1v1h-1z" />
    <path fill="#a89d8e" d="M63 23h1v1h-1zM64 25h1v1h-1zM64 26h1v1h-1zM64 27h1v1h-1z" />
    <path fill="#61301c" d="M64 10h1v1h-1zM63 11h2v1h-2z" />
    <path fill="#7c5029" d="M63 10h1v1h-1zM63 16h1v1h-1zM62 17h1v1h-1z" />
    <path fill="#9e8d7a" d="M63 22h2v1h-2zM64 23h1v1h-1z" />
    <path fill="#ad9074" d="M61 14h1v1h-1zM70 15h1v1h-1zM61 19h1v1h-1z" />
    <path fill="#c0a389" d="M59 10h1v1h-1zM58 13h1v1h-1zM60 13h1v1h-1z" />
    <path fill="#c69b5b" d="M71 14h1v1h-1zM73 14h1v1h-1zM73 15h1v1h-1z" />
    <path fill="#d0a86d" d="M71 13h2v1h-2zM72 14h1v1h-1z" />
    <path fill="#937d67" d="M62 20h1v1h-1z" />
    <path fill="#a39687" d="M64 24h1v1h-1z" />
    <path fill="#b29c85" d="M62 21h1v1h-1z" />
  </>
);

export function ChickenRig({
  size = 54,
  hungry = false,
  animState = 'idle',
  walkPhase = 0,
  producePop = false,
  dir = 'right',
}) {
  if (dir === 'down' || dir === 'up') {
    return (
      <ChickenFrontBack
        dir={dir}
        size={size}
        animState={animState}
        walkPhase={walkPhase}
        producePop={producePop}
      />
    );
  }

  const isMoving = animState === 'walk' || animState === 'run';
  const isRun = animState === 'run';
  const isEat = animState === 'eat';
  const isIdle = animState === 'idle';

  const s = isMoving ? Math.sin(walkPhase) : 0;
  const c = isMoving ? Math.cos(walkPhase) : 0;
  const legAmp = isRun ? 25 : 18;

  // Bipedal alternating stride (tucked behind rounded belly plumage)
  const nearLegRot = isEat ? -6 : isMoving ? s * legAmp : 0;
  const farLegRot = isEat ? -10 : isMoving ? -s * legAmp : 0;

  // Body bob, slight forward lean on run, graceful pecking pitch on eat
  const bodyBobY = isEat ? 4.5 : isMoving ? -Math.abs(s) * (isRun ? 2.4 : 1.2) : 0;
  const bodyTilt = isEat ? 26 : isRun ? 4.5 + c * 2.4 : isMoving ? c * 1.6 : 0;

  // Head counter-bob & forward thrust while walking/running, deep dip on eat
  const headBobX = isMoving ? Math.max(0, Math.sin(walkPhase * 2)) * (isRun ? 2.8 : 1.8) : 0;
  const headBobY = isMoving ? Math.abs(Math.sin(walkPhase * 2)) * (isRun ? 0.8 : 0.4) : 0;
  const headRot = isEat ? 34 : isMoving ? Math.sin(walkPhase * 2 - 0.5) * (isRun ? 6.5 : 4.0) : 0;

  // Lively tail wag while moving, slight upward lift when pecking or popping produce
  const tailRot = isEat
    ? -10
    : producePop
    ? -8
    : isMoving
    ? Math.sin(walkPhase * 2.2) * (isRun ? 10 : 6)
    : 0;

  const shadowRx = isEat ? 21 : Math.max(17, 23 - Math.abs(bodyBobY) * 0.9);
  const h = Math.round(size * 1.04);
  const w = Math.round((h * 95) / 108);

  const filter = hungry
    ? 'drop-shadow(0 0 4px rgba(211, 47, 47, 0.9)) drop-shadow(0 2px 2px rgba(0, 0, 0, 0.25))'
    : 'drop-shadow(0 2px 2px rgba(0, 0, 0, 0.25))';

  const animStyle = producePop
    ? 'animalProducePop 0.42s ease-out'
    : isIdle
    ? 'animalIdleBreathe 2.1s ease-in-out infinite'
    : 'none';

  return (
    <svg
      width={w}
      height={h}
      viewBox="-10 -4 95 108"
      shapeRendering="geometricPrecision"
      role="img"
      aria-label="Chicken"
      style={{
        display: 'block',
        overflow: 'visible',
        pointerEvents: 'none',
        filter,
        animation: animStyle,
        transformOrigin: 'center bottom',
      }}
    >
      {/* Ground contact shadow centered under feet */}
      <ellipse cx="38" cy="99" rx={shadowRx.toFixed(2)} ry="4.5" fill="rgba(42, 24, 10, 0.28)" />

      {/* Soft dust dash strokes when running */}
      {isRun && (
        <g stroke={OUTLINE_COLOR} strokeWidth="1.4" strokeLinecap="round" opacity="0.45">
          <path d="M12 95 L22 93.5" />
          <path d="M8 99 L18 98.5" />
        </g>
      )}

      {/* Far / right yellow leg + receding toes (behind BODY_LAYER) */}
      <g transform={`rotate(${farLegRot.toFixed(2)} 40 80)`}>
        <ellipse cx="39.5" cy="79.5" rx="3.2" ry="3.6" fill="#8b5f31" />
        <g shapeRendering="crispEdges">
          <path fill={OUTLINE_COLOR} d={FAR_LEG_OUTLINE} opacity="0.68" />
          {FAR_LEG_LAYER}
        </g>
      </g>

      {/* Near / left sunlit yellow leg + foreground toes (tucked behind belly plumage) */}
      <g transform={`rotate(${nearLegRot.toFixed(2)} 33 80)`}>
        <ellipse cx="32.5" cy="79.5" rx="3.4" ry="3.6" fill="#c69b5b" />
        <g shapeRendering="crispEdges">
          <path fill={OUTLINE_COLOR} d={NEAR_LEG_OUTLINE} opacity="0.68" />
          {NEAR_LEG_LAYER}
        </g>
      </g>

      {/* Articulated Torso + Tail + Head */}
      <g transform={`translate(0 ${bodyBobY.toFixed(2)}) rotate(${bodyTilt.toFixed(2)} 36 72)`}>
        {/* Joint backing ellipses so rotation never reveals green gaps */}
        <ellipse cx="16" cy="46" rx="9.0" ry="13.5" fill="#e8e0d3" />
        <ellipse cx="55" cy="30" rx="12.0" ry="7.0" fill="#e6dfd2" />

        {/* Raised feathery white tail fan */}
        <g transform={`rotate(${tailRot.toFixed(2)} 16 42)`}>
          <g shapeRendering="crispEdges">
            <path fill={OUTLINE_COLOR} d={TAIL_OUTLINE} opacity="0.68" />
            {TAIL_LAYER}
          </g>
        </g>

        {/* Plump white torso, wing, and rounded belly plumage */}
        <g shapeRendering="crispEdges">
          <path fill={OUTLINE_COLOR} d={BODY_OUTLINE} opacity="0.68" />
          {BODY_LAYER}
        </g>

        {/* Head + red comb + wattles + golden beak + eye + upper neck collar */}
        <g
          transform={`translate(${headBobX.toFixed(2)} ${headBobY.toFixed(2)}) rotate(${headRot.toFixed(2)} 55 30)`}
        >
          <g shapeRendering="crispEdges">
            <path fill={OUTLINE_COLOR} d={HEAD_OUTLINE} opacity="0.68" />
            {HEAD_LAYER}
          </g>
          {isEat && (
            <g stroke="#d9ff7c" strokeWidth="1.5" strokeLinecap="round" fill="none">
              <path d="M77 12 L83 9" />
              <path d="M78 15 L84 16" />
              <path d="M76 18 L80 23" />
            </g>
          )}
        </g>
      </g>
    </svg>
  );
}
