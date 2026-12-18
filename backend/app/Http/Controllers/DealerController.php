<?php

namespace App\Http\Controllers;

use App\Models\Dealer;
use Illuminate\Http\Request;

class DealerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Dealer::query();

        if ($request->filled('city')) {
            $query->where('city', $request->input('city'));
        };

        if ($request->filled('country')) {
            $query->where('country', $request->input('country'));
        };

        return $query->get();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'city' => 'required|string|max:255',
            'country' => 'required|string|max:255',
            'employees_count' => 'required|integer|min:0',
            'manufacturer_id' => 'required|exists:manufacturers,id'
        ]);

        $dealer = Dealer::create($validated);

        return response()->json($dealer, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Dealer $dealer)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Dealer $dealer)
    {
        $validated = $request->validate([
            'city' => 'required|string',
            'country' => 'required|string',
            'employees_count' => 'required|integer',
            'manufacturers' => 'exists:manufacturers,id'
        ]);

        $dealer->update($validated);

        return response()->json([
            'message' => 'Updated successfully',
            'data' => $dealer
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Dealer $dealer)
    {
        $dealer->delete();
        return response()->noContent();
        // TODO: update the id
    }

    /**
     * Count a full list of dealers.
     */
    public function count()
    {
        return response()->json([
            'count' => Dealer::count(),
        ]);
    }

    /**
     * List of available filters for dealers.
     */

    public function filters()
    {
        return [
            'cities' => Dealer::query()->distinct()->orderBy('city')->pluck('city'),
            'countries' => Dealer::query()->distinct()->orderBy('country')->pluck('country'),
        ];
    }
}
