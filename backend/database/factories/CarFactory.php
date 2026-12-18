<?php

namespace Database\Factories;

use App\Models\Dealer;
use App\Models\Manufacturer;
use Faker\Provider\FakeCar;
use Illuminate\Database\Eloquent\Factories\Factory;

class CarFactory extends Factory
{
    public function definition(): array
    {
        $this->faker->addProvider(new FakeCar($this->faker));

        return [
            'model' => $this->faker->vehicleModel(),
            'color' => $this->faker->safeColorName(),
            'size' => $this->faker->randomElement(['Compact', 'Sedan', 'SUV', 'Truck', 'Coupe', 'Van']),
            'fuel_type' => $this->faker->vehicleFuelType(),
            'dealer_id' => Dealer::factory(),
            'manufacturer_id' => Manufacturer::factory(),
        ];
    }
}
