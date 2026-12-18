<?php

namespace Database\Seeders;

use App\Models\Car;
use App\Models\Dealer;
use App\Models\Manufacturer;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $manufacturers = Manufacturer::factory()->count(10)->create();
        $dealers = Dealer::factory()->count(10)->create();
        foreach ($dealers as $dealer) {
            $selectedManufacturers = $manufacturers->random(3);

            foreach ($selectedManufacturers as $selectedManufacturer) {
                $dealer->manufacturers()->attach($selectedManufacturer->id);
                Car::factory()
                    ->count(10)
                    ->create([
                        'dealer_id' => $dealer->id,
                        'manufacturer_id' => $selectedManufacturer->id,
                    ]);
            }
        }
    }
}
