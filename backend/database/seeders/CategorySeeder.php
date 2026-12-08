<?php


namespace Database\Seeders;


use App\Models\Category;
use Illuminate\Database\Seeder;


class CategorySeeder extends Seeder {
  
    public function run(): void {
        $categories = [
            [
                'company_id' => 1,
                'name' => 'Eletrônicos',
                'description' => 'Produtos eletrônicos em geral.'
            ],
            [
                'company_id' => 1,
                'name' => 'Informática',
                'description' => 'Computadores e equipamentos de informática.'
            ],
            [
                'company_id' => 1,
                'name' => 'Periféricos',
                'description' => 'Periféricos para computadores.'
            ],
            [
                'company_id' => 1,
                'name' => 'Acessórios',
                'description' => 'Acessórios e complementos diversos.'
            ],
            [
                'company_id' => 1,
                'name' => 'Escritório',
                'description' => 'Materiais e equipamentos de escritório.'
            ]
        ];
        foreach ($categories as $category) {
            Category::firstOrCreate(
                [ 'company_id' => $category['company_id'] ],
                [ 'name' => $category['name'] ],
                [ 'description' => $category['description'] ]
            );
        }
    }

}