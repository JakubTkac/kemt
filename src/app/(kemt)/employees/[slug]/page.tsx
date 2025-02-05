import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import type { Metadata } from 'next/types'
import { getLocale } from '@/utilities/getLocale'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const employees = await payload.find({
    collection: 'employees',
    draft: false,
    limit: 1000,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = employees.docs.map(({ slug }) => ({
    slug,
  }))

  return params
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function EmployeePage({ params: paramsPromise }: Args) {
  const { slug = '' } = await paramsPromise
  const payload = await getPayload({ config: configPromise })
  const locale = await getLocale()

  const result = await payload.find({
    collection: 'employees',
    locale,
    where: {
      slug: {
        equals: slug,
      },
    },
    limit: 1,
    pagination: false,
    depth: 2, // Increase depth if you need more populated fields
  })

  const employee = result.docs[0]

  if (!employee) {
    return <div className="container mx-auto pt-24">Employee not found.</div>
  }

  return (
    <article className="pt-24 pb-24 container mx-auto">
      <h1 className="text-4xl font-bold mb-6">{employee.title}</h1>
      {employee.image && typeof employee.image === 'object' && 'url' in employee.image ? (
        <img
          src={employee.image?.url ?? undefined}
          alt={employee.title || 'Employee image'}
          className="w-full h-auto mb-6 rounded"
        />
      ) : null}
      <div className="mb-4">
        <p className="text-lg">
          <strong>Email:</strong> {employee.email}
        </p>
        <p className="text-lg">
          <strong>Phone:</strong> {employee.phoneNumber}
        </p>
        <p className="text-lg">
          <strong>Address:</strong> {employee.address}
        </p>
        <p className="text-lg">
          <strong>Room:</strong> {employee.roomNumber}
        </p>
      </div>
      <div>
        <h2 className="text-2xl font-semibold mb-2">Description</h2>
        <p>{employee.description}</p>
      </div>
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  const payload = await getPayload({ config: configPromise })
  const locale = await getLocale()

  const result = await payload.find({
    collection: 'employees',
    locale,
    where: {
      slug: {
        equals: slug,
      },
    },
    limit: 1,
    pagination: false,
    depth: 0,
  })

  const employee = result.docs[0]

  return {
    title: employee ? `${employee.title} | Employees` : 'Employee Not Found',
    description: employee?.description,
  }
}
