// Solve a code challenge (e.g., anagram detector, palindrome, valid parentheses) — clean OOP, classes/methods, error handling, no copy-paste from AI


function isPalindrome(word: string): boolean {
   try{
   
   if (typeof word !== 'string') throw 'that is not a word';
   
   const reverseWord = word.split('').reverse().join('');

   if (word === reverseWord){
    console.log("That's a palindrome");
    return true
   }else { 
    console.log("That's not a palindrome");
    return false;
   }
   }
   catch(err){
    console.error(err);
    return false;
   }
  

}


// Run the code on terminal
console.log(isPalindrome('dad'));
console.log(isPalindrome('ana'));
console.log(isPalindrome('abracadabra'));
console.log(isPalindrome('321'));
console.log(isPalindrome(950));






//adding a comment for git
// adding a second comment
// another change from github
/// another changeee