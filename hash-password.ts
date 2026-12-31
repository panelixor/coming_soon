import crypto from "crypto";

const password = process.argv[2];
if (!password) {
    console.log(`A password is required\nUsage: bun run hashpwd [password]`)
    process.exit(1)
}

const salt = crypto.randomBytes(16).toString("hex");
const hash = crypto.scryptSync(password, salt, 64).toString("hex");
const hashPwd = `${salt}:${hash}`
console.log(`PASSWORD="${hashPwd}"`)