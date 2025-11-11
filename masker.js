function maskEmail(email) {
  const index = email.indexOf("@");
const username = email.slice(0,index);
const asterisks = "*".repeat(username.length-2);
const firstchar = email[0];
const lastchar = username[username.length-1];
const slice = email.slice(index);
return firstchar+asterisks+lastchar+slice;
}
console.log(maskEmail("apple.pie@example.com"));
console.log(maskEmail("freecodecamp@example.com"));
console.log(maskEmail("info@test.dev"));
console.log(maskEmail("user@domain.org"));
console.log(maskEmail("karina.pikulenko@gmail.com"));
