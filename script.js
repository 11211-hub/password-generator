 function generatePassword() {
  const PasswordLength = 18;
  const characterSet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=';
  let password = '';

  for (let i = 0; i < PasswordLength; i++) {
    const randomIndex = Math.floor(Math.random() * characterSet.length);
    password += characterSet.charAt(randomIndex);
  };

  document.getElementById('password').value = password;
};


 function Reset() {
      document.getElementById("password").value = "";
    }

function generateSpecialCharacter(length = 6) {
      const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
      let password = "";
      for (let i = 0; i < length; i++) {
        password += symbols[Math.floor(Math.random() * symbols.length)];
      }
      document.getElementById("password").value = password;
    }


 function generateUppercase(length = 8) {
      const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      let password = "";
      for (let i = 0; i < length; i++) {
        password += upper[Math.floor(Math.random() * upper.length)];
      }
      document.getElementById("password").value = password;
    }

 function generateLowercase(length = 8) {
      const lower = "abcdefghijklmnopqrstuvwxyz";
      let password = "";
      for (let i = 0; i < length; i++) {
        password += lower[Math.floor(Math.random() * lower.length)];
      }
      document.getElementById("password").value = password;
    }


 
    
    function Copy() {
    const passwordField = document.getElementById("password");
    
    
    passwordField.select();
    passwordField.setSelectionRange(0, 99999);

    
    document.execCommand("copy");

    
    alert("Password copied: " + passwordField.value);
  }







