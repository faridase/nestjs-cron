/* eslint-disable prettier/prettier */
import * as bcrypt from 'bcrypt';


async function hashPassword(password){
    const saltOrRounds = 11;
    const hash = await bcrypt.hash(password, saltOrRounds);
    return hash;
}

async function compareHash(password, hashString){
    return await bcrypt.compare(password, hashString);
}

async function compareString(hashedpassword, hashString){
    return hashedpassword === hashString;
}

export { hashPassword, compareHash, compareString }