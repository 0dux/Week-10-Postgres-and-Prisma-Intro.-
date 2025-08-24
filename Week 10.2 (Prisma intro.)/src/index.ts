import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function insertUser(
  email: string,
  password: string,
  firstName: string,
  lastName?: string
) {
  const res = await prisma.user.create({
    data: {
      email,
      password,
      firstName,
      lastName,
    },
  });
  console.log(res);
}

// insertUser("1@gmail.com", "pass", "lolol");
// insertUser("2@gmail.com", "fail", "sheesh");
// insertUser("3@gmail.com", "reappear", "blah");
