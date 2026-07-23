// app/employees/page.tsx
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import React from 'react'
import { getLocale } from '@/utilities/getLocale'

export const dynamic = 'force-static'
export const revalidate = 600

export default async function EmployeesPage() {
  const payload = await getPayload({ config: configPromise })
  const locale = await getLocale()

  // Query employees with defaultPopulate (so that image is populated)
  const employees = await payload.find({
    collection: 'employees',
    depth: 1,
    limit: 20,
    locale,
    overrideAccess: false,
    select: {
      title: true,
      slug: true,
      email: true,
      image: true,
      meta: true,
    },
    pagination: false,
  })

  return (
    <div className="pt-24 pb-24">
      <div className="container mx-auto mb-16">
        <h1 className="text-4xl font-bold mb-8 text-center">Employees</h1>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {employees.docs.map((employee: any) => (
            <li key={employee.id} className="p-4 border rounded hover:shadow-lg">
              <a href={`/employees/${employee.slug}`} className="block">
                <h2 className="text-2xl font-semibold mb-2">{employee.title}</h2>
                {employee.image && typeof employee.image === 'object' && 'url' in employee.image ? (
                  <img
                    src={employee.image.url}
                    alt={employee.title}
                    className="w-full h-auto mb-2 rounded"
                  />
                ) : null}
                <p className="text-sm text-gray-700">{employee.email}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
