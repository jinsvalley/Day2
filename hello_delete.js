const fs = require("fs");
const os = require("os");
const path = require("path");

const desktopPath = path.join(os.homedir(), "Desktop");
const monthFolders = Array.from({ length: 12 }, (_, index) =>
  path.join(desktopPath, `${index + 1}월`)
);

const foldersToDelete = monthFolders.filter((folderPath) =>
  fs.existsSync(folderPath)
);

for (const folderPath of foldersToDelete) {
  const folderInfo = fs.lstatSync(folderPath);
  if (!folderInfo.isDirectory()) {
    throw new Error(`폴더가 아니므로 삭제할 수 없습니다: ${folderPath}`);
  }

  if (fs.readdirSync(folderPath).length > 0) {
    throw new Error(`내용물이 있어 삭제하지 않았습니다: ${folderPath}`);
  }
}

for (const folderPath of monthFolders) {
  if (!fs.existsSync(folderPath)) {
    console.log(`폴더 없음, 건너뜀: ${folderPath}`);
    continue;
  }

  fs.rmdirSync(folderPath);
  console.log(`폴더 삭제 완료: ${folderPath}`);
}