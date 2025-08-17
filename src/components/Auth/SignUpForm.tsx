'use client'
import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

interface FormData {
    fullName: string;
    email: string;
    password: string
}

const SignUpForm = () => {
    const [isSubmittingForm, setIsSubmittingForm] = useState(false)
    const router = useRouter()

    const form = useForm<FormData>({
        defaultValues: {
            fullName: '',
            email: '',
            password: ''
        }
    })

    function onSubmit(data: FormData) {
        setIsSubmittingForm(true)

        axios.post('/api/sign-up', data).then((response) => {
            toast.success(response.data.message)
            router.replace('/sign-in')
        }).catch((error) => {
            console.log(error)
            if (error.response) {
                toast.error(error.response?.data?.message)
            } else if (error.request) {
                toast.error('No response from server')
            } else {
                toast.error('Server error')
            }
        }).finally(() => setIsSubmittingForm(false))
    }
    return (
        <div className='w-full max-w-xl'>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Full Name</FormLabel>
                                <FormControl>
                                    <Input placeholder="Enter full name" {...field} />
                                </FormControl>
                                <FormDescription>
                                    This is your public display name.
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                    <Input placeholder="Enter your email" type='email' {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Password</FormLabel>
                                <FormControl>
                                    <Input placeholder="Enter your password" type='password' {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit">{isSubmittingForm ? "Submitting" : "Submit"}</Button>
                </form>
            </Form>
        </div>
    )
}

export default SignUpForm