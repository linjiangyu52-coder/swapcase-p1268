import { readdirSync as list, readFileSync as read, writeFileSync as write } from "fs";
const file = list("/input")[0];
const bytes = read("/input/" + file);
bytes.forEach((byte, index) => {
  if (byte > 64 && byte < 91 || byte > 96 && byte < 123) bytes[index] ^= 32;
});
write("/output/" + file.slice(0, -3) + ".out", bytes);
