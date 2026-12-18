<?php

namespace App\Http\Controllers;

use App\Models\Car;
use Illuminate\Http\Request;

class CarController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Car::query();

        if ($request->filled('color')) {
            $query->where('color', $request->input('color'));
        };
        if ($request->filled('size')) {
            $query->where('size', $request->input('size'));
        };
        if ($request->filled('fuel_type')) {
            $query->where('fuel_type', $request->input('fuel_type'));
        };

        return $query->get();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'model' => 'required|string|max:255',
            'color' => 'required|string|max:255',
            'size' => 'required|string|max:255',
            'fuel_type' => 'required|string|max:255',
            'dealer_id' => 'required|exists:dealers,id',
            'manufacturer_id' => 'required|exists:manufacturers,id'
        ]);

        $car = Car::create($validated);

        return response()->json($car, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Car $car)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Car $car)
    {
        $validated = $request->validate([
            'model' => 'string|max:255',
            'fuel_type' => 'string|max:255',
            'size' => 'string|max:255',
            'color' => 'string|max:255',
            'dealer_id' => 'exists:dealers,id',
            'manufacturer_id' => 'exists:manufacturers,id'
        ]);

        $car->update($validated);

        return response()->json([
            'message' => 'Updated successfully',
            'data' => $car
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Car $car)
    {
        $car->delete();
        return response()->noContent();
        // TODO: update the id
    }

    /**
     * Count a full list of cars.
     */
    public function count()
    {
        return response()->json([
            'count' => Car::count(),
        ]);
    }

    /**
     * Get available filters for cars.
     */

    public function filters()
    {
        return [
            'colors' => Car::query()->distinct()->orderBy('color')->pluck('color'),
            'sizes' => Car::query()->distinct()->orderBy('size')->pluck('size'),
            'fuel_types' => Car::query()->distinct()->orderBy('fuel_type')->pluck('fuel_type'),
        ];
    }
}
