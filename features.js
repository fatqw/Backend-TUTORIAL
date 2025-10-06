

const gfname = "MrsRandom";
const gfname2 = "MrsRandom1";
const gfname3 = "MrsRandom2";

export default gfname;
export { gfname2, gfname3 }

export const MyLuckyNumber = () => {
  return `${Math.floor(Math.random() * 100)}%`;
};