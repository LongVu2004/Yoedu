import { Button, Form, Image } from 'antd';

import { Link, useNavigate } from 'react-router-dom';

import { useAppSelector, useAppDispatch } from '@/app/redux/hooks';

import YoeduLogo from '@/assets/images/yoedu-logo.svg';
import CardCustom from '@/shared/components/card/CardCustom';
import { FormFieldType } from '@/shared/types/form-field-type';
import { loginFormFields } from '@/features/auth/constants/login-form-fields';
import { loginThunk } from '@/features/auth/store/auth-thunk';
import { useNotification } from '@/shared/hooks/useNotification';
import InputPasswordCustom from '@/shared/components/input/InputPasswordCustom';
import InputCustom from '@/shared/components/input/InputCustom';

type LoginFormValues = {
  email: string;
  password: string;
};

const LoginPage = () => {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.auth);
  const { showNotification } = useNotification();

  const navigate = useNavigate();

  const [form] = Form.useForm<LoginFormValues>();

  const onFinish = async (values: LoginFormValues) => {
    try {
      await dispatch(
        loginThunk({
          email: values.email,
          password: values.password,
        }),
      ).unwrap();

      showNotification(
        'success',
        'Đăng nhập thành công',
        'Bạn đã đăng nhập thành công. Vui lòng tiếp tục sử dụng hệ thống.',
      );

      navigate('/', { replace: true });
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : typeof error === 'string' ? error : 'Đã xảy ra lỗi. Vui lòng thử lại.';

      showNotification('error', 'Đăng nhập thất bại', errorMessage);
    }
  };

  return (
    <CardCustom className="w-full border-0 shadow-xl rounded-xl overflow-hidden">
      {/* Logo Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-12 flex flex-col items-center justify-center">
        <div className="h-20 w-20 rounded-full bg-white flex items-center justify-center shadow-lg">
          <Image src={YoeduLogo} preview={false} className="h-16 w-16" />
        </div>
        <h1 className="mt-6 text-3xl font-bold text-white">YOEDU</h1>
      </div>

      {/* Content Section */}
      <div className="px-8 py-8">
        <div className="mb-8 text-center">
          <h2 className="mb-2 font-bold text-2xl text-gray-900">Đăng nhập</h2>
          <span className="text-gray-500 text-sm">Nhập thông tin tài khoản để tiếp tục</span>
        </div>

        <Form form={form} layout="vertical" autoComplete="off" onFinish={onFinish}>
          {loginFormFields.map((field) => (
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

          <div className="mb-6 flex items-center justify-end">
            <Link to="/auth/forgot-password" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Quên mật khẩu?
            </Link>
          </div>

          <Form.Item className="mb-2">
            <Button loading={loading} htmlType="submit" type="primary" block size="large" className="bg-blue-600 hover:bg-blue-700 h-12 font-semibold">
              Đăng nhập
            </Button>
          </Form.Item>
        </Form>

        <div className="mt-6 text-center">
          <span className="text-gray-600">Chưa có tài khoản? </span>
          <Link to="/auth/register" className="font-semibold text-blue-600 hover:text-blue-700">
            Đăng ký ngay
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

export default LoginPage;
