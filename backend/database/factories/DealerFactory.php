<?php

namespace Database\Factories;

use App\Models\Manufacturer;
use Illuminate\Database\Eloquent\Factories\Factory;

class DealerFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name' => $this->faker->company() . ' Motors',
            'city' => $this->faker->city(),
            'country' => $this->faker->country(),
            'employees_count' => $this->faker->numberBetween(5, 150),
        ];
    }
}
