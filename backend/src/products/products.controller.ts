
import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ConflictException } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Prisma } from '@prisma/client';
import { AuthGuard } from '@nestjs/passport';
import { CreateProductDto } from './dto/create-product.dto';

@Controller('products')
@UseGuards(AuthGuard('jwt'))
export class ProductsController {
    constructor(private readonly productsService: ProductsService) { }

    @Post()
    async create(@Body() createProductDto: CreateProductDto) {
        try {
            console.log('Received product creation request:', JSON.stringify(createProductDto, null, 2));
            const result = await this.productsService.create(createProductDto);
            console.log('Product created successfully:', result);
            return result;
        } catch (error) {
            console.error('Error creating product:', error);

            // Check for Prisma unique constraint violation
            if (error.code === 'P2002' || (error.message && error.message.includes('Unique constraint failed'))) {
                throw new ConflictException(`Product with SKU "${createProductDto.sku}" already exists`);
            }

            // Re-throw other errors as internal server error but with more context
            throw new Error(`Failed to create product: ${error.message || 'Unknown error'}`);
        }
    }

    @Get()
    findAll() {
        return this.productsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.productsService.findOne(+id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateProductDto: Prisma.ProductUpdateInput) {
        return this.productsService.update(+id, updateProductDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.productsService.remove(+id);
    }
}
