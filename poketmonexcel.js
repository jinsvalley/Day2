const fs = require("fs");
const os = require("os");
const path = require("path");
const ExcelJS = require("exceljs");
const pokemon = require("pokemon");

const pokemonList = pokemon.all("ko").map((name, index) => ({
  id: index + 1,
  name,
}));

if (pokemonList.length < 300) {
  throw new Error(`포켓몬 데이터가 300마리보다 적습니다: ${pokemonList.length}마리`);
}

for (let index = pokemonList.length - 1; index > 0; index -= 1) {
  const randomIndex = Math.floor(Math.random() * (index + 1));
  [pokemonList[index], pokemonList[randomIndex]] = [
    pokemonList[randomIndex],
    pokemonList[index],
  ];
}

const selectedPokemon = pokemonList.slice(0, 300);
const outputFolder = path.join(os.homedir(), "Desktop", "포켓몬리스트");
const outputFile = path.join(outputFolder, "랜덤 포켓몬 300마리.xlsx");

async function createWorkbook() {
  fs.mkdirSync(outputFolder, { recursive: true });

  const workbook = new ExcelJS.Workbook();
  workbook.creator = "Pokémon List Generator";

  const worksheet = workbook.addWorksheet("포켓몬 목록");
  worksheet.columns = [
    { header: "도감 번호", key: "id", width: 14 },
    { header: "포켓몬 이름", key: "name", width: 24 },
  ];
  worksheet.addRows(selectedPokemon);
  worksheet.getRow(1).font = { bold: true };
  worksheet.views = [{ state: "frozen", ySplit: 1 }];

  await workbook.xlsx.writeFile(outputFile);
  console.log(`엑셀 파일 생성 완료: ${outputFile}`);
}

createWorkbook().catch((error) => {
  console.error("엑셀 파일 생성 실패:", error);
  process.exitCode = 1;
});