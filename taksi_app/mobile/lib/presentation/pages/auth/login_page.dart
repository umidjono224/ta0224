import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:intl_phone_number_input/intl_phone_number_input.dart';

/// Kirish sahifasi
class LoginPage extends ConsumerStatefulWidget {
  const LoginPage({Key? key}) : super(key: key);

  @override
  ConsumerState<LoginPage> createState() => _LoginPageState();
}

class _LoginPageState extends ConsumerState<LoginPage> {
  final _phoneController = TextEditingController();
  final _passwordController = TextEditingController();
  bool _obscurePassword = true;
  String _initialCountry = 'UZ';

  @override
  void dispose() {
    _phoneController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  void _handleLogin() {
    // API chaqiruvi
    if (_phoneController.text.isEmpty || _passwordController.text.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Telefon va parolni kiriting'),
          backgroundColor: Colors.red,
        ),
      );
      return;
    }

    // Backend ga jo'natish
    print('Kirish: ${_phoneController.text}');
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SingleChildScrollView(
        child: Padding(
          padding: EdgeInsets.all(24.w),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SizedBox(height: 40.h),
              // Header
              Text(
                'Kirish',
                style: Theme.of(context).textTheme.displayMedium,
              ),
              SizedBox(height: 8.h),
              Text(
                'Akkauntingizga kirish uchun telefon va parolni kiriting',
                style: Theme.of(context).textTheme.bodyMedium,
              ),
              SizedBox(height: 40.h),
              // Telefon input
              Text(
                'Telefon raqami',
                style: Theme.of(context).textTheme.titleLarge,
              ),
              SizedBox(height: 12.h),
              Container(
                decoration: BoxDecoration(
                  border: Border.all(
                    color: const Color(0xFFE5E7EB),
                  ),
                  borderRadius: BorderRadius.circular(12.r),
                ),
                child: InternationalPhoneNumberInput(
                  onInputChanged: (PhoneNumber number) {
                    _phoneController.text = number.phoneNumber ?? '';
                  },
                  initialValue: PhoneNumber(
                    isoCode: 'UZ',
                    dialCode: '+998',
                  ),
                  inputDecoration: InputDecoration(
                    border: InputBorder.none,
                    hintText: '901234567',
                    contentPadding: EdgeInsets.symmetric(
                      horizontal: 16.w,
                      vertical: 14.h,
                    ),
                  ),
                  countries: const ['UZ'],
                  isEnabled: true,
                  autoValidateMode: AutovalidateMode.disabled,
                  formatInput: false,
                ),
              ),
              SizedBox(height: 24.h),
              // Parol input
              Text(
                'Parol',
                style: Theme.of(context).textTheme.titleLarge,
              ),
              SizedBox(height: 12.h),
              TextField(
                controller: _passwordController,
                obscureText: _obscurePassword,
                decoration: InputDecoration(
                  hintText: 'Parolni kiriting',
                  suffixIcon: IconButton(
                    icon: Icon(
                      _obscurePassword
                          ? Icons.visibility_off
                          : Icons.visibility,
                    ),
                    onPressed: () {
                      setState(() {
                        _obscurePassword = !_obscurePassword;
                      });
                    },
                  ),
                ),
              ),
              SizedBox(height: 32.h),
              // Kirish tugmasi
              SizedBox(
                width: double.infinity,
                height: 52.h,
                child: ElevatedButton(
                  onPressed: _handleLogin,
                  child: Text(
                    'Kirish',
                    style: TextStyle(
                      fontSize: 16.sp,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
              ),
              SizedBox(height: 20.h),
              // Ro'yxatdan o'tish
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Text(
                    'Hisob yo\'qmi? ',
                    style: Theme.of(context).textTheme.bodyMedium,
                  ),
                  GestureDetector(
                    onTap: () {
                      Navigator.pushNamed(context, '/register');
                    },
                    child: Text(
                      'Ro\'yxatdan o\'tish',
                      style: TextStyle(
                        fontSize: 14.sp,
                        color: const Color(0xFF2563EB),
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}
