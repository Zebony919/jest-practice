export default function caesarCipher(string, num) {
  let cipher = "";

  for (let i = 0; i < string.length; i++) {
    const letter = string[i];

    if (letter.match(/[a-z]/i)) {
      cipher += String.fromCharCode(97 + ((string.charCodeAt(i) + num - 97) % 26));
    } else if (letter.match(/[A-Z]/i)) {
      cipher += String.fromCharCode(65 + ((string.charCodeAt(i) + num - 65) % 26));
    } else {
      cipher += string[i];
    }
  }
  
  return cipher;
}