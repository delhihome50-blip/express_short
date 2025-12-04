// export const PORT = isNaN(process.env.PORT) ? 3000 : parseInt(process.env.PORT);

import {z} from "zod";
const ageSchema = z.number().min(18).max(100).int();
const UserAge = 18;

// const praseUserAge= ageSchema.parse(UserAge);

// const {data , error, successs} = ageSchema.safeParse(UserAge);

// console.log(successs);

// try{
//     const prasedUserAge = ageSchema.parse(UserAge);
//     console.log(prasedUserAge);
// }catch(err){
//     if(err.instanceof.ZodError){
//         console.log(err.issue[0].massage);
//     }else{
//         console.log("Unexpected error:", err);
//     }
// }



const portSchema= z.coerce.number().min(1).max(65535).default(3000);

export const PORT = portSchema.parse(process.env.PORT);