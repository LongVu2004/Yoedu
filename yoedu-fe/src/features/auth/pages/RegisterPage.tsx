import { Button, Form, Image } from 'antd';

import { Link, useNavigate } from 'react-router-dom';

import YoeduLogo from '@/assets/images/yoedu-logo.svg';

import CardCustom from '@/shared/components/card/CardCustom';

import { FormFieldType } from '@/shared/types/form-field-type';
import { useAppSelector, useAppDispatch } from '@/app/redux/hooks';
import { registerThunk } from '@/features/auth/store/auth-thunk';
import { registerFormFields } from '@/features/auth/constants/register-form-fields';
import { useNotification } from '@/shared/hooks/useNotification';
import InputCustom from '@/shared/components/input/InputCustom';
import InputPasswordCustom from '@/shared/components/input/InputPasswordCustom';

type RegisterFormValues = {
  email: string;
  password: string;
  confirmPassword: string;
};

const RegisterPage = () => {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.auth);

  const { showNotification } = useNotification();

  const navigate = useNavigate();

  const [form] = Form.useForm<RegisterFormValues>();

  const onFinish = async (values: RegisterFormValues) => {
    try {
      await dispatch(
        registerThunk({
          email: values.email,
          password: values.password,
        }),
      ).unwrap();

      showNotification(
        'success',
        'Đăng ký thành công',
        'Bạn đã đăng ký tài khoản thành công. Vui lòng đăng nhập để tiếp tục.',
      );

      navigate('/auth/login', { replace: true });
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : String(error);

      showNotification(
        'error',
        'Đăng ký thất bại',
        errorMessage || 'Đã xảy ra lỗi. Vui lòng thử lại.',
      );
    }
  };

  return (
    <CardCustom className="w-full border-0 shadow-xl rounded-xl overflow-hidden">
      {/* Logo Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-12 flex flex-col items-center justify-center">
        <div className="h-20 w-20 rounded-full bg-white flex items-center justify-center shadow-lg">
          <Image src={YoeduLogo} preview={false} className="h-16 w-16" />
        </div>
        <h1 className="mt-6 text-3xl font-bold text-white">YOEDU</h1>
      </div>

      {/* Content Section */}
      <div className="px-8 py-8">
        <div className="mb-8 text-center">
          <h2 className="mb-2 font-bold text-2xl text-gray-900">Đăng ký</h2>
          <span className="text-gray-500 text-sm">Tạo tài khoản để bắt đầu sử dụng hệ thống</span>
        </div>

        {/* FORM */}
        <Form form={form} layout="vertical" autoComplete="off" onFinish={onFinish}>
          {registerFormFields.map((field) => (
            <Form.Item key={field.name} label={<span className="text-gray-700 font-medium">{field.label}</span>} name={field.name} rules={field.rules}>
              {(() => {
                switch (field.type) {
                  case FormFieldType.InputPassword:
                    return (
                      <InputPasswordCustom placeholder={field.placeholder} prefix={<field.icon />} />
                    );
                  case FormFieldType.Input:
                  default:
                    return <InputCustom placeholder={field.placeholder} prefix={<field.icon />} />;
                }
              })()}
            </Form.Item>
          ))}

          {/* SUBMIT */}
          <Form.Item className="mb-2">
            <Button loading={loading} htmlType="submit" type="primary" block size="large" className="bg-purple-600 hover:bg-purple-700 h-12 font-semibold">
              Đăng ký
            </Button>
          </Form.Item>
        </Form>

        {/* LOGIN LINK */}
        <div className="mt-6 text-center">
          <span className="text-gray-600">Đã có tài khoản? </span>
          <Link to="/auth/login" className="font-semibold text-purple-600 hover:text-purple-700">
            Đăng nhập
          </Link>
        </div>
      </div>

      {/* Footer Section */}
      <div className="px-8 py-4 bg-gray-50 border-t border-gray-100 text-center">
        <span className="text-xs text-gray-500">© 2026 YOEDU. Hệ thống quản lý đào tạo.</span>
      </div>
    </CardCustom>
  );
};

export default RegisterPage;
