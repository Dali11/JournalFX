"use client"

import {CountrySelectField} from '@/components/forms/CountrySelectField'
import FooterLink from '@/components/forms/FooterLink'
import InputField from '@/components/forms/InputField'
import { Button } from '@/components/ui/button'
import { useForm } from 'react-hook-form'

const SignUpPage = () => {

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormData>({
    defaultValues: {
      fullName: '',
    email: '',
    password: '',
    country: 'MW',
    },
    mode: 'onBlur'

  })
  const onSubmit = async (data: SignUpFormData) => {
    try { 
      console.log(data)
  } catch (error) {
    console.error('Error during sign up:', error)
  }}

  return (
    <>
      <h1 className='font-bold text-xl mb-4 mt-12 lg:mt-18'>Sign Up</h1>

      <form onSubmit={handleSubmit(onSubmit)} className='space-y-5'>
        {/* INPUT */}
          <InputField 
            name = 'fullName'
            label = 'Full Name'
            placeholder ="Jon Doe"
            register={register}
            error={errors.fullName}
            validation={{ required: 'Full name is required', minLength: 2 }}
          />

          <InputField 
            name = 'email'
            label = 'Email'
            placeholder ="contact@dali.com"
            register={register}
            error={errors.email}
            validation={{ required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' } }}
          />

          {/*  */}
          <CountrySelectField
            name="country"
            label="Country"
            control={control}
            error={errors.country}
            required
          />

          <InputField 
            name = 'password'
            label = 'Password'
            placeholder ="Enter a strong password"
            register={register}
            type='password'
            error={errors.password}
            validation={{ required: 'Password is required', minLength: 8 }}
          />

        <Button type='submit' disabled={isSubmitting} className='yellow-btn w-full lg:mt-5'>
          {isSubmitting ? 'Creating Your Account' : 'Start Your Journaling Today'}
        </Button>

        <FooterLink text='Already have an account?' linkText='Sign In' href='/sign-in' /> 
      </form>
    </>
  )
}

export default SignUpPage