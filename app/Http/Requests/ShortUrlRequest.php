<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;

class ShortUrlRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $rules = [
            'original_url' => ['required', 'url:http,https', 'max:2048'],
        ];

        if (Auth::check()) {
            $rules['short_code'] = [
                'nullable',
                'string',
                'max:60',
                'regex:/^[a-zA-Z0-9]+$/',
                'unique:short_urls,short_code',
            ];
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'short_code.regex' => 'The short code may only contain letters and numbers.',
            'short_code.unique' => 'This short code has already been taken.',
        ];
    }
}
