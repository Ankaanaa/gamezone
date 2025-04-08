
// import { PrismaClient } from '@prisma/client'
// import bcrypt from 'bcrypt'
// const prisma = new PrismaClient()

// export async function POST(request: Request) {
//   try {
//     const { email, password } = await request.json()

//     const existingUser = await prisma.user.findUnique({
//       where: { email },
//     })

//     if (existingUser) {
//       return new Response('User already exists', { status: 400 })
//     }
//     const hashedPassword = await bcrypt.hash(password, 10)
//     const user = await prisma.user.create({
//       data: {
//         email,
//         password: hashedPassword, // Важно помнить, что пароль сохраняется в открытом виде
//       },
//     })

//     return new Response(JSON.stringify(user), { status: 201 })
//   } catch (error) {
//     return new Response('Error creating user', { status: 500 })
//   }
// }