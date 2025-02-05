const days = ['Pondelok', 'Utorok', 'Streda', 'Štvrtok', 'Piatok', 'Sobota', 'Nedeľa']

export const hours = [
  '06:45 - 07:30',
  '07:30 - 08:15',
  '08:15 - 09:00',
  '09:10 - 09:55',
  '09:55 - 10:40',
  '10:50 - 11:35',
  '11:35 - 12:20',
  '12:20 - 13:05',
  '13:30 - 14:15',
  '14:15 - 15:00',
  '15:10 - 15:55',
  '15:55 - 16:40',
  '16:50 - 17:35',
  '17:35 - 18:20',
  '18:30 - 19:15',
  '19:15 - 20:00',
]

export interface ScheduleItem {
  day: string
  startHour: number
  duration: number
  subject: string
  type: string
  room: string
  teacher: string
  group: string
}

interface EmployeeScheduleProps {
  schedule: ScheduleItem[]
}

const EmployeeSchedule: React.FC<EmployeeScheduleProps> = ({ schedule }) => {
  return (
    <div className="grid gap-4">
      {days.map((day) => {
        const daySchedule = schedule.filter((item) => item.day === day)
        if (daySchedule.length === 0) return null

        return (
          <div key={day} className="border rounded-lg p-4">
            <h4 className="font-bold mb-2">{day}</h4>
            <div className="space-y-2">
              {daySchedule.map((item, index) => {
                // Ensure that the indices are within bounds of the hours array.
                const startBlock = hours[item.startHour]
                const endBlock = hours[item.startHour + item.duration - 1]

                // Extract the start time (first part before the hyphen) and
                // the end time (second part after the hyphen) from the respective blocks.
                const startTime = startBlock ? startBlock.split(' - ')[0] : ''
                const endTime = endBlock ? endBlock.split(' - ')[1] : ''

                return (
                  <div key={index} className="bg-orange-100 p-2 rounded">
                    <p className="font-semibold">{item.subject}</p>
                    <p className="text-sm">{`${startTime} - ${endTime}`}</p>
                    <p className="text-sm">{`${item.type} - ${item.room}`}</p>
                    <p className="text-sm">{item.teacher}</p>
                    <p className="text-sm">{item.group}</p>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default EmployeeSchedule
