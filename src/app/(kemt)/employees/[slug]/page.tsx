import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import type { Metadata } from 'next/types'
import { getLocale } from '@/utilities/getLocale'
import extractSchedule from '@/utilities/extractSchedule'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import EmployeeSchedule from '@/components/EmployeeSchedule'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Phone, Mail, MapPin, DoorClosed, Briefcase, Users, Calendar, User } from 'lucide-react'
import { parseScheduleTable } from '@/utilities/parseScheduleTable'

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

  let scheduleHtml: string | null = null
  if (employee.maisId) {
    try {
      const scheduleResponse = await fetch('https://maisportal.tuke.sk/portal/rozvrhy.mais', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          akcia: 'zobraz_rozvrh',
          reportFormat: 'html',
          searchRadio: 'P',
          typRadio: 'typ_tyzdenny',
          zvolenaFakultaId: '6878',
          zvoleneObdobieId: '55483250',
          zvolenePracoviskoId: '7046',
          zvolenyZamestnanecId: String(employee.maisId),
        }).toString(),
      })

      if (scheduleResponse.ok) {
        const fullHtml = await scheduleResponse.text()
        scheduleHtml = extractSchedule(fullHtml)
      } else {
        console.error('Error fetching schedule', scheduleResponse.statusText)
      }
    } catch (error) {
      console.error('Error during schedule fetch', error)
    }
  }

  const scheduleData = scheduleHtml ? parseScheduleTable(scheduleHtml) : []

  console.log('employee', employee)

  return (
    <div className="container mx-auto py-8">
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="flex flex-col sm:flex-row items-center gap-6">
          <Avatar className="w-32 h-32">
            <AvatarImage
              src={
                employee.image && typeof employee.image === 'object' && employee.image.url
                  ? employee.image.url
                  : undefined
              }
              alt={employee.title}
            />
            <AvatarFallback>
              {employee.title
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </AvatarFallback>
          </Avatar>
          <div className="text-center sm:text-left">
            <CardTitle className="text-3xl font-bold">
              {employee.titlesBeforeName} {employee.title} {employee.titlesAfterName}
            </CardTitle>
            <p className="text-xl text-muted-foreground flex items-center justify-center sm:justify-start gap-2 mt-2">
              <Briefcase className="w-5 h-5" />
              {employee.title}
            </p>
            <p className="text-lg text-muted-foreground flex items-center justify-center sm:justify-start gap-2 mt-1">
              <Users className="w-5 h-5" />
              {employee.departmentTitle}
            </p>
          </div>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <User className="w-5 h-5" />
                Contact Information
              </h3>
              <p className="flex items-center gap-2 mb-1">
                <Phone className="w-4 h-4" />
                {employee.phoneNumber}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                {employee.email}
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Location
              </h3>
              <p className="flex items-center gap-2 mb-1">
                <MapPin className="w-4 h-4" />
                {employee.address}
              </p>
              <p className="flex items-center gap-2">
                <DoorClosed className="w-4 h-4" />
                {employee.roomNumber}
              </p>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <User className="w-5 h-5" />
              About
            </h3>
            <p>{employee.description}</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Schedule
            </h3>
            {scheduleHtml ? (
              <EmployeeSchedule schedule={scheduleData} />
            ) : (
              // <div className="overflow-x-auto" dangerouslySetInnerHTML={{ __html: scheduleHtml }} />
              <p>No schedule available.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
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
