import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import FilterDropdown from '@/components/custom/FilterDropdown'
import { useEffect, useMemo, useRef, useState } from 'react';


const filterSections = [
  {
    key: 'status',
    label: 'Status',
    options: [
      { label: 'Full', value: 'full' },
      { label: 'Empty', value: 'empty' },
      { label: 'Issued', value: 'issued' },
    ],
  },
  {
    key: 'type',
    label: 'Type',
    options: [
      { label: 'Oxygen', value: 'oxygen' },
      { label: 'Argon', value: 'argon' },
    ],
  },
  {
    key: 'issued_to',
    label: 'Issued',
    options: [
      { label: 'Plant A', value: '1' },
      { label: 'Plant B', value: '2' },
      { label: 'Plant C', value: '3' },
    ],
  },
  {
    key: 'condition_type',
    label: 'Damage',
    options: [
      { label: 'No Damage', value: 'no_damage' },
      { label: 'Damage', value: 'damage' },
    ],
  },

]

const descriptions = [
  "The system successfully completed the scheduled maintenance process during the off-peak hours, ensuring that all services were optimized and running smoothly without affecting any active users or ongoing operations within the platform.",
  "A user reported difficulty while attempting to log into the application, which was later identified as a temporary authentication service delay caused by a network synchronization issue between the login server and the user database.",
  "During the nightly backup routine, the database was securely exported and stored in the cloud backup storage, ensuring that all critical business data remains protected and recoverable in case of unexpected system failures.",
  "The development team deployed a new feature that allows administrators to track inventory items more efficiently through a centralized dashboard that provides real-time analytics and detailed usage reports.",
  "After reviewing system performance metrics, several backend API endpoints were optimized, resulting in significantly improved response times and better scalability during high-traffic periods.",
  "A new security update was successfully applied to the production environment, addressing previously identified vulnerabilities and enhancing the system’s overall protection against unauthorized access attempts.",
  "Customer feedback collected through the support portal highlighted several UI improvements that could enhance user experience, including better navigation, improved form validation, and clearer visual indicators.",
  "The server infrastructure underwent a controlled restart process to apply configuration updates and ensure that all services were properly synchronized with the latest deployment changes.",
  "A new employee onboarding workflow was initiated, allowing HR and IT teams to automatically assign system permissions, create user accounts, and provide access to necessary internal tools.",
  "The email notification service configuration was updated to support improved delivery reliability, including retry mechanisms and better handling of delayed or failed message transmissions.",
  "A bug was discovered in the payment processing module that occasionally caused transaction delays, and the development team has already started investigating the root cause.",
  "Automated reports summarizing daily operational statistics were successfully generated and distributed to relevant department heads for analysis and decision-making purposes.",
  "The system monitoring tools were updated to trigger alerts whenever unusual activity or performance degradation is detected, helping the technical team respond more quickly to potential issues.",
  "Application logs were collected and archived in a secure storage environment, allowing developers and system administrators to analyze historical activity when diagnosing problems.",
  "User profile data was successfully updated after validation checks confirmed that the provided information matched the required format and security policies.",
  "A password reset request was processed through the secure authentication service, allowing the user to regain access to their account while maintaining strict security standards.",
  "Integration with an external analytics API was successfully completed, enabling the application to fetch real-time performance insights and user engagement statistics.",
  "The synchronization process between multiple microservices completed successfully, ensuring that all distributed components of the system are working with consistent data.",
  "New dashboard components were added to display business metrics, including sales performance, user engagement trends, and operational efficiency indicators.",
  "Server resource utilization was closely monitored to ensure optimal allocation of CPU, memory, and storage, preventing potential bottlenecks during peak usage.",
  "An issue reported by a customer was assigned to the development team with detailed logs and reproduction steps to help them quickly identify and resolve the problem.",
  "The file upload module was tested under multiple scenarios to verify that it can handle large files, maintain secure storage, and provide accurate progress indicators.",
  "Several improvements were made to ensure that the application layout adapts properly to mobile devices, tablets, and various screen resolutions.",
  "User access roles were modified by the system administrator to ensure that sensitive data remains accessible only to authorized personnel.",
  "A scheduled data cleanup process removed outdated records and temporary files, helping maintain database efficiency and reduce unnecessary storage consumption.",
  "The application was upgraded to a newer software version that includes enhanced performance features and compatibility improvements.",
  "A customer support ticket was carefully reviewed and resolved after identifying the root cause of the issue and providing the user with appropriate guidance.",
  "The notification service was tested to confirm that alerts, reminders, and updates are delivered promptly to users through email and in-app messages.",
  "System administrators conducted a detailed review of error logs to identify recurring issues and implement preventive measures.",
  "A new data export feature was enabled, allowing users to download reports in multiple formats such as CSV and PDF.",
  "Cloud storage integration was configured to automatically synchronize uploaded documents with a secure remote storage provider.",
  "Additional firewall rules were implemented to block suspicious traffic and prevent unauthorized attempts to access internal services.",
  "API performance metrics indicated that response times improved significantly after optimizing database queries and caching mechanisms.",
  "A new module for tracking user activity across the platform was activated to provide insights into system usage and behavior patterns.",
  "Daily operational reports were automatically generated by the analytics engine and shared with management for performance evaluation.",
  "Background task processing queues successfully completed all pending jobs, ensuring that asynchronous operations were executed without delays.",
  "Role-based access control policies were enhanced to allow more granular permission management across various modules.",
  "System configuration parameters were updated to support new deployment requirements and improve compatibility with external services.",
  "A temporary network connectivity issue was resolved after identifying a misconfiguration in the gateway routing settings.",
  "The automated testing pipeline completed successfully, confirming that the latest code changes did not introduce regressions or unexpected errors."
];

export function Dashboard() {
    const containerRef = useRef(null);
  const [width, setWidth] = useState(1200);
const [layout, setLayout ]= useState([]);




return (
    <div>
      <div className='flex justify-end mb-4'>
        <FilterDropdown
          filterSections={filterSections}
          initialFilter={{
            status: '',
            type: '',
            issued_to: '',
            condition_type: '',
          }}
          onApply={(filter) => console.log('Applied filter:', filter)}
          onClear={() => console.log('Cleared filter')}
        />
      </div>
      <div className='grid grid-cols-4 gap-4'>
        {descriptions.map((description, index) => (
          <Card key={index} className='p-4 font-sans'>
            {description}
          </Card>
        ))}
      </div>
    </div>
  )
}

