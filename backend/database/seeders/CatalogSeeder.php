<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;

class CatalogSeeder extends Seeder
{
    public function run(): void
    {
        $category = Category::firstOrCreate([
            'name' => 'Audio',
        ]);

        $products = [
            [
                'name' => 'Auriculares',
                'description' => 'Auriculares inalámbricos con cancelación de ruido y hasta 24 horas de batería.',
                'price' => '29.95',
            ],
            [
                'name' => 'Altavoz',
                'description' => 'Altavoz Bluetooth portátil resistente al agua con sonido envolvente de 360 grados.',
                'price' => '39.95',
            ],
            [
                'name' => 'Micrófono',
                'description' => 'Micrófono de condensador USB ideal para streaming, pódcast y videollamadas.',
                'price' => '54.95',
            ],
        ];

        foreach ($products as $data) {
            Product::updateOrCreate(
                [
                    'category_id' => $category->id,
                    'name' => $data['name'],
                ],
                [
                    'description' => $data['description'],
                    'price' => $data['price'],
                ]
            );
        }
    }
}