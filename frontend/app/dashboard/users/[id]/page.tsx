'use client'

import React from 'react'
import UserForm from '@/components/dashboard/UserForm'
import { Button } from '@/components/ui/button'
import { useDeleteUserApi } from '@/services/react-query/hooks/useUsersApi'
import { useRouter, useParams } from 'next/navigation'

const UserDetails = () => {
  const router = useRouter()
  const params = useParams()
  const id = Number(params?.id)

  const deleteData = useDeleteUserApi(id)

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteData.mutateAsync()
        router.push('/dashboard/users')
      } catch (error) {
        console.error('Error deleting user:', error)
      }
    }
  }

  return (
    <main className="min-h-screen p-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">User Details</h1>
          <Button variant="destructive" onClick={handleDelete}>
            Delete User
          </Button>
        </div>
        <UserForm />
      </div>
    </main>
  )
}

export default UserDetails
