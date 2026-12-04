import images from "../images";

const WISH_API_LINK = ""; // use mo
const cdnLink =
  "https://res.cloudinary.com/do6sozxbo/image/upload/f_auto,q_auto/v1/wedding5";

// common

// config Confetti

const configConfetti = {
  angle: "188",
  spread: 360,
  startVelocity: "50",
  elementCount: "133",
  dragFriction: 0.12,
  duration: 3000,
  stagger: "0",
  width: "10px",
  height: "10px",
  perspective: "500px",
  colors: ["#a864fd", "#29cdff", "#78ff44", "#ff718d", "#fdff6a"],
};

const weddingInfo = [
  {
    time: {
      date: "16/1",
      year: "2027",
      time: "11:00",
      full: "Thứ Bảy, Ngày 16 Tháng 1 năm 2027"
    },
    address: "Thôn  , xã sông lô , tỉnh phú thọ",
    street: "Thôn đồng thinh , xã sông lô , tỉnh phú thọ",
    phone: "0375 889 827",
    posision: "bottom left",
  },
];

// December
const daysInMonth = [
  {
    title: "mon",
    days: [0, 2, 9, 16, 23, 30],
  },
  {
    title: "tue",
    days: [0, 3, 10, 17, 24, 31],
  },
  {
    title: "wed",
    days: [0, 4, 11, 18, 25, 0],
  },
  {
    title: "thu",
    days: [0, 5, 12, 19, 26, 0],
  },
  {
    title: "fri",
    days: [0, 6, 13, 20, 27, 0],
  },
  {
    title: "sat",
    days: [0, 7, 14, 21, 27, 0],
  },
  {
    title: "sun",
    days: [1, 8, 15, 22, 29, 0],
  },
];

// invitation intro (first section)
const introSection = {
  mainImage:
    "https://lh3.googleusercontent.com/rd-d/ALs6j_GKiRJW9_3-l5RetgiW1E-Rnc0_vw0EqsWbW05jAY85tHfk77KRRWz_6idKJl3kIXTCeR-NAY_nPF-BJZwH594jwFk867AhHbDnCYpR6GO-cVrVwu7gSEk5oEd-DrWvRU7btvh00RZqlRqZXBpCfZwqWzQAUBzQDCOjvCXy_zeyPB3XVHL3CWYvCWSlw-biQJaHvZc0x5emsLfs8qF7TfmAAHW3EzFX5B8FLN1l-Ng_u2Y4NSqo_r-upmUH_HT2u_zjM13Wxhw_rJQ94ZMIkjj4E_tCpYaLelhcQ3jyJ3nkzldtlNWfB6TjwHngoZetkSL8u5UXH-6eFmeQ0PElA246P_6QSlMOkc2DLoqtGZZ2A0hDs6HAulsT-eXL1yQv6nUtgffqA5DQk4Hpa8wn4dfkl4tqrH5VCNs5GRXPsBXdBJxAJc3MvH3V2WQlaq2WZaKE6bZjKgcPsqzd9yEFOkiNa9OjhbBF2T5v8Bx1_i53AmkGVpINi8E-eAdL6gF3yk4UdoPa7Z3J2Cewz8ZE23jd7Rb0fcO_NeZJ7Gx5rhlFa1KBr8zvICqxBJlNaT0tcdBeQa3lsQOQE9B8SQnOGSDbztN6TJfxiYbzabhjbxRYtORtjbyFBeabOFSuV7CQDB1LUMH_AHcEapwjkC7t69Mtl-bbu9wPYQjMdtvkNJTqmPdfaRPa8ti7ccZ6-eRneAw6NNg9_Id3ijFlZkjb_F6GJz0loATmQljE5kB5lqkXVIUKHiPK5vToR3L1HSD31EzzTTT42gSa_S6XyhHG5dEPCg4N-MgT_CVTIFG-6q2XeHGv8f_V5nNekRENNmKUjH3QLuIIJB6MT1M9IbgyJBwjHm1-w3tdSsc-WRrt3_JoNczS3oJ5W0tkuHrCU4Jtnmrqj9Dwvck3agOJGG3mATV5hhM5lp1tPp6IlnEmBdS7FZhnUpIYTDmD6t9s_QC8xIffL1cKD7zJMsInC3xROPoOPaK6ScS3eag0mXYtRwSFJZqXHykJQMVJi09Jr_dRCCFQuAIYa3kngFZA8XZlYd4kxrOvHwhk-dgd-BGQM_xa05tKALbLe2Ml9Pfj8wO7CMfPL-NTr0S65cCIxaUYM28Wg7VrespCcV9gLXDoqFiuwTzBNtj1iDGx42vk-OdFHR2DyfDMD4YYGoNLOcNBLtJFwwQoo--tLyo0ADd1sPOCgzgWQOBrJj5qum9bEp5veT7FsKt7TCOTzoxddrQMFHs7LbeMGrFAjnlY0PSqEVa0oHgZZs_DKWRuXcoh7uQji6fC1epSR-dTgzn4rsRixDLDtum1S-c=w1366-h647?auditContext=prefetch",
  brideFirstLetter: "M",
  groomFirstLetter: "A",
};

// profile section

const profileSection = {
  description:
    "Hôn nhân không phải là một điểm đến mà là một cuộc hành trình nơi mà hai người cùng xây dựng và phát triển",
  profiles: [
    {
      title: "bride",
      name: "Nguyễn Thị Mỹ Ngọc",
      avatar: ["https://lh3.google.com/u/0/d/1-CYQDJcRZCy9UQoBq4fTOjJvRWW3hBzP=w1366-h647-iv2?auditContext=prefetch"],
      images: ["https://lh3.google.com/u/0/d/1UC8GtKe3sd5RjaMFCagHG-la7LUJLiGc=w1366-h647-iv2?auditContext=forDisplay", "https://lh3.google.com/u/0/d/1G1gX4rvam3XF3pK8P4ajzQ293IILVgzy=w1366-h647-iv2?auditContext=prefetch"],
    },
    {
      title: "groom",
      name: "Hoàng Minh An",
      avatar: ["https://lh3.google.com/u/0/d/1gcDtaOb-6Jqg2YOCNBmFGKzi-1KpuP8q=w1366-h647-iv2?auditContext=prefetch"],
      images: ["https://lh3.google.com/u/0/d/1gcDtaOb-6Jqg2YOCNBmFGKzi-1KpuP8q=w1366-h647-iv2?auditContext=prefetch", "https://lh3.google.com/u/0/d/1gcDtaOb-6Jqg2YOCNBmFGKzi-1KpuP8q=w1366-h647-iv2?auditContext=prefetch"],
    },
  ],
};

// invitation section

const invitationSection = {
  imgs: [`${cdnLink}/e7`, "https://lh3.google.com/u/0/d/1gcDtaOb-6Jqg2YOCNBmFGKzi-1KpuP8q=w1366-h647-iv2?auditContext=prefetch", "https://lh3.google.com/u/0/d/1gcDtaOb-6Jqg2YOCNBmFGKzi-1KpuP8q=w1366-h647-iv2?auditContext=prefetch"],
  activeDay: 16,
};

// album section

const albumSection = {
  images: [
    "https://lh3.google.com/u/0/d/1ZsLnrJk947yQZ4ugn8ynqPEzxKg8u4SO=w1366-h647-iv1?auditContext=prefetch",
    "https://lh3.google.com/u/0/d/1ZsLnrJk947yQZ4ugn8ynqPEzxKg8u4SO=w1366-h647-iv1?auditContext=prefetch",
    "https://lh3.google.com/u/0/d/1ZsLnrJk947yQZ4ugn8ynqPEzxKg8u4SO=w1366-h647-iv1?auditContext=prefetch",
    "https://lh3.google.com/u/0/d/1ZsLnrJk947yQZ4ugn8ynqPEzxKg8u4SO=w1366-h647-iv1?auditContext=prefetch",
    "https://lh3.google.com/u/0/d/1ZsLnrJk947yQZ4ugn8ynqPEzxKg8u4SO=w1366-h647-iv1?auditContext=prefetch",
    "https://lh3.google.com/u/0/d/1ZsLnrJk947yQZ4ugn8ynqPEzxKg8u4SO=w1366-h647-iv1?auditContext=prefetch",
  ],
};

// guestbook section

const guestbookSection = {
  image: `${cdnLink}/e5`,
  time: "12/12/2024",
};

// gift section

const giftSection = {
  image:
    "https://res.cloudinary.com/do6sozxbo/image/upload/v1730383598/wedding5/am3.jpg",
  brideBank: {
    name: "Nguyễn Thị Mỹ Ngọc",
    bankName: "Techcombank ",
    bankNumber: "9881238888",
  },
  groomBank: {
    name: "Hoàng Minh An",
    bankName: "TPbank",
    bankNumber: "59626686886",
  },
};

// timer
const timerSection = {
  weddingTime: {
    year: 2027,
    day: 16,
    month: 1,
  },
};

// final section

const finalSection = {
  images: [
    "https://lh3.google.com/u/0/d/1ZsLnrJk947yQZ4ugn8ynqPEzxKg8u4SO=w1366-h647-iv1?auditContext=prefetch",
    "https://lh3.google.com/u/0/d/1ZsLnrJk947yQZ4ugn8ynqPEzxKg8u4SO=w1366-h647-iv1?auditContext=prefetch",
    "https://lh3.google.com/u/0/d/1ZsLnrJk947yQZ4ugn8ynqPEzxKg8u4SO=w1366-h647-iv1?auditContext=prefetch",
    "https://lh3.google.com/u/0/d/1ZsLnrJk947yQZ4ugn8ynqPEzxKg8u4SO=w1366-h647-iv1?auditContext=prefetch",
  ],
};

// Album Page

const albumPage = [
  topImage: "https://lh3.google.com/u/0/d/1ZsLnrJk947yQZ4ugn8ynqPEzxKg8u4SO=w1366-h647-iv1?auditContext=prefetch",
  bottomImage: "https://lh3.google.com/u/0/d/1ZsLnrJk947yQZ4ugn8ynqPEzxKg8u4SO=w1366-h647-iv1?auditContext=prefetch",
  mainImage: "https://lh3.google.com/u/0/d/1ZsLnrJk947yQZ4ugn8ynqPEzxKg8u4SO=w1366-h647-iv1?auditContext=prefetch",
];

const albumA = [
  {
    imgs: [
      {
        id: 1,
        img: `${cdnLink}/e1`,
      },

      {
        id: 2,
        img: `${cdnLink}/e4`,
      },
    ],
  },

  {
    imgs: [
      {
        id: 3,
        img: `${cdnLink}/e3`,
      },
      {
        id: 4,
        img: `${cdnLink}/e5`,
      },
    ],
  },

  {
    imgs: [
      {
        id: 5,
        img: `${cdnLink}/e6`,
      },
      {
        id: 6,
        img: `${cdnLink}/e7`,
      },
    ],
  },

  {
    imgs: [
      {
        id: 7,
        img: `${cdnLink}/e8`,
      },
      {
        id: 8,
        img: `${cdnLink}/groom3`,
      },
    ],
  },
];

const albumB = [
  {
    imgs: [
      {
        id: 9,
        img: `${cdnLink}/e9`,
      },
    ],
  },

  {
    imgs: [
      {
        id: 10,
        img: `${cdnLink}/e13`,
      },
    ],
  },
  {
    imgs: [
      {
        id: 11,
        img: `${cdnLink}/e10`,
      },
    ],
  },
  {
    imgs: [
      {
        id: 12,
        img: `${cdnLink}/e11`,
      },
    ],
  },
];

const albumC = [
  {
    imgs: [
      {
        id: 13,
        img: `${cdnLink}/e15`,
      },
    ],
  },
  {
    imgs: [
      {
        id: 14,
        img: `${cdnLink}/e14`,
      },
    ],
  },
  {
    imgs: [
      {
        id: 15,
        img: `${cdnLink}/e16`,
      },
    ],
  },
  {
    imgs: [
      {
        id: 16,
        img: `${cdnLink}/e17`,
      },
    ],
  },
];

const albums = [...albumA, ...albumB, ...albumC]; // for preview

const metaData = {
  main: {
    title: "Báo Hỉ An - Ngọc | Kính Mời",
    graphImage:
      "https://lh3.google.com/u/0/d/1F7MAtCnlKmsT6SpLtQ75NmgzNKhzVlvu=w1366-h647-iv2?auditContext=prefetch",
  },

  wish: {
    title: "Tất cả lời chúc dành cho An - Ngọc",
    graphImage:
      "https://res.cloudinary.com/do6sozxbo/image/upload/v1730558395/wedding5/am11.jpg",
  },

  invitation: {
    title: "Báo Hỉ | Form Nhập Tên",
    graphImage:
      "https://res.cloudinary.com/do6sozxbo/image/upload/v1730394150/wedding5_1/a3.jpg",
  },
  album: {
    title: "Album của An - Ngọc`",
    graphImage:
      "https://res.cloudinary.com/do6sozxbo/image/upload/v1730558395/wedding5/final3.jpg",
  },
};

export {
  weddingInfo,
  daysInMonth,
  albumPage,
  albumA,
  albumB,
  albumC,
  albums,
  configConfetti,
  introSection,
  profileSection,
  invitationSection,
  albumSection,
  guestbookSection,
  giftSection,
  timerSection,
  finalSection,
  WISH_API_LINK,
  metaData,
};
