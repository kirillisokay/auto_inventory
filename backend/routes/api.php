<?php

use App\Http\Controllers\CarController;
use App\Http\Controllers\DealerController;
use App\Http\Controllers\ManufacturerController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return '/';
});

Route::get('cars/count', [CarController::class, 'count']);
Route::get('cars/filters', [CarController::class, 'filters']);
Route::get('dealers/count', [DealerController::class, 'count']);
Route::get('dealers/filters', [DealerController::class, 'filters']);
Route::get('manufacturers/count', [ManufacturerController::class, 'count']);

Route::apiResource('cars', CarController::class)->except(['show']);
Route::apiResource('dealers', DealerController::class)->except(['show']);
Route::apiResource('manufacturers', ManufacturerController::class)->except(['show']);
