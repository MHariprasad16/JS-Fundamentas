//!Example
let user = {
  name: "suresh",
  address: {
    place: "MTPL",
    pincode: 505325
  }
}
//*Explanation

//*Without Optional chaning
console.log(user.address.place.area.landmark)//Uncaught TypeError: Cannot read properties of undefined (reading 'landmark')

//*With OptionalChanning
console.log(user?.address?.place?.area?.landmark)//Undefine