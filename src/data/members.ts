import evandra from "../assets/img/members/evandra.webp";
import iman from "../assets/img/members/iman.webp";
import syifa from "../assets/img/members/syifa.webp";

export interface Member {
  name: string;
  major: string;
  photo: string;
}

export const members: Member[] = [
  { name: "Muhammad Syifaurrohman", major: "Ilmu Komputer '22", photo: syifa },
  { name: "Evandra Afif", major: "Fisika '23", photo: evandra },
  { name: "Imanur Islahunnufus", major: "Psikologi '24", photo: iman },
];
