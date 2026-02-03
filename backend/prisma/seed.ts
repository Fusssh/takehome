
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    const password = await bcrypt.hash('password', 10);

    // Manager
    const manager = await prisma.user.upsert({
        where: { email: 'manager@test.com' },
        update: {},
        create: {
            email: 'manager@test.com',
            password,
            role: 'MANAGER',
        },
    });

    // Store Keeper
    const storeKeeper = await prisma.user.upsert({
        where: { email: 'keeper@test.com' },
        update: {},
        create: {
            email: 'keeper@test.com',
            password,
            role: 'STORE_KEEPER',
        },
    });

    const product1 = await prisma.product.upsert({
        where: { sku: 'IP12PRO' },
        update: {},
        create: {
            name: 'Iphone 12 Pro',
            category: 'Smartphone',
            price: 1000,
            stock: 50,
            sku: 'IP12PRO',
            description: 'The latest iPhone',
            image: 'https://images.unsplash.com/photo-1605236453806-6ff36a86fa2e?w=800&q=80',
        },
    });

    const product2 = await prisma.product.upsert({
        where: { sku: 'MBP2023' },
        update: {},
        create: {
            name: 'Macbook Pro 2023',
            category: 'Laptop',
            price: 2000,
            stock: 30,
            sku: 'MBP2023',
            description: 'M2 Pro Chip',
            image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?w=800&q=80',
        },
    });

    console.log({ manager, storeKeeper, product1, product2 });

    console.log({ manager, storeKeeper });
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
