<?php

namespace Database\Factories;

use Faker\Provider\FakeCar;
use Illuminate\Database\Eloquent\Factories\Factory;

class ManufacturerFactory extends Factory
{
    public function definition(): array
    {
        $this->faker->addProvider(new FakeCar($this->faker));

        return [
            'name' => $this->faker->vehicleBrand(),
        ];
    }
}
