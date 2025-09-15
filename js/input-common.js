const ERROR_MSG = "必須項目を入力してください";
function validateInputs(inputIds) {
  let isValid = true;
  $("#errorMsg").text("");
  
  
  inputIds.forEach(id => {
    $("#" + id).removeClass("input_error")
    let val = $("#" + id).val().trim();
    if(val === "") {
      $("#" + id).addClass("input_error");
      isValid = false;
    }
  });
  if(!isValid) {
    $("#errorMsg").text(ERROR_MSG);
  }
  
  return isValid;
}