
function doPost(e) {

  var sheet = SpreadsheetApp
    .openById("ID_DA_PLANILHA")
    .getSheetByName("Dados");

  var data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    new Date(),
    JSON.stringify(data)
  ]);

  return ContentService.createTextOutput("OK");
}
