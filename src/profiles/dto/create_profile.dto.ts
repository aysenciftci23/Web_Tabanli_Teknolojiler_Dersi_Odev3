import { IsNotEmpty, Matches, MinLength, Contains } from 'class-validator';

export class CreateProfileDto {
    @IsNotEmpty({ message: 'Username is required' })
    username: string;

    @IsNotEmpty({ message: 'Email is required' })
    @Contains('@', { message: 'Email must contain @ symbol' })
    email: string;

    @IsNotEmpty({ message: 'Password is required' })
    @MinLength(8, { message: 'Password must be at least 8 characters long' })
    @Matches(/(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/, {
        message: 'Password must contain uppercase, lowercase, number and special character'
    })
    password: string;

    @IsNotEmpty({ message: 'Confirm password is required' })
    confirmPassword: string;

    @IsNotEmpty({ message: 'Photo is required' })
    photo: string; // URL veya base64 string
}