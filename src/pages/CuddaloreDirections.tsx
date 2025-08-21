import { Title, Text, Card, Grid, Button } from '@mantine/core';
import { 
  IconCar,
  IconBus,
  IconTrain,
  IconExternalLink,
  IconArrowLeft
} from '@tabler/icons-react';
import { Link } from 'react-router-dom';

const CuddaloreDirections = () => {
  const transportationOptions = [
    {
      icon: <IconCar className="h-8 w-8" />,
      title: 'By Car',
      description: 'Located on East Coast Road (ECR). Easy access from Chennai and Pondicherry. Ample parking available.'
    },
    {
      icon: <IconBus className="h-8 w-8" />,
      title: 'By Bus',
      description: 'Take any city bus to Cuddalore Bus Stand. We\'re a 10-minute walk or 5-minute auto ride away.'
    },
    {
      icon: <IconTrain className="h-8 w-8" />,
      title: 'By Train',
      description: 'Cuddalore Railway Station is 3 km away. Auto-rickshaws and taxis are readily available.'
    }
  ];

  return (
    <div>
      {/* Back Navigation */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            to="/branches"
            className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-medium transition-colors"
          >
            <IconArrowLeft className="h-4 w-4" />
            Back to All Branches
          </Link>
        </div>
      </div>

      {/* Branch Information */}
      <div className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start gap-8">
            {/* Branch Details */}
            <div className="w-full md:w-1/3">
              <Title order={1} className="text-3xl font-bold text-gray-900 mb-6">
                 Cuddalore Branch
               </Title>
              <Card shadow="md" padding="lg" radius="md" withBorder className="bg-gray-50">
                <div className="space-y-4">
                  <div>
                    <Title order={3} size="h4" className="text-lg font-semibold text-gray-900">
                      Address
                    </Title>
                    <Text size="sm" c="dimmed" className="mt-2">
                      TSK Cement & Steel<br />
                      123, East Coast Road<br />
                      Cuddalore - 607001<br />
                      Tamil Nadu, India
                    </Text>
                  </div>
                  <div>
                    <Title order={3} size="h4" className="text-lg font-semibold text-gray-900">
                      Contact
                    </Title>
                    <Text size="sm" c="dimmed" className="mt-2">
                      Phone: +91 4142 123456<br />
                      Email: cuddalore@tskcement.com
                    </Text>
                  </div>
                  <div>
                    <Title order={3} size="h4" className="text-lg font-semibold text-gray-900">
                      Working Hours
                    </Title>
                    <Text size="sm" c="dimmed" className="mt-2">
                      Monday - Saturday: 9:00 AM - 6:00 PM<br />
                      Sunday: Closed
                    </Text>
                  </div>
                </div>
              </Card>
            </div>

            {/* Google Maps */}
            <div className="w-full md:w-2/3">
              <Card shadow="lg" radius="md" withBorder className="bg-white overflow-hidden">
                <div className="relative overflow-hidden w-full" style={{ paddingTop: '75%' }}>
                  <iframe
                    className="absolute top-0 left-0 bottom-0 right-0 w-full h-full border-0"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62645.88050789875!2d79.7401562!3d11.750081449999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a549c9be1831c3f%3A0xc5b67ab71b583d24!2sCuddalore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1647886475721!5m2!1sen!2sin"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Directions Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Title order={2} className="text-2xl font-bold text-gray-900 mb-8">
          How to Reach Us
        </Title>
        <Grid gutter="lg">
          {transportationOptions.map((option, index) => (
            <Grid.Col key={index} span={{ base: 12, md: 4 }}>
              <Card shadow="md" padding="lg" radius="md" withBorder>
                <div className="flex items-center mb-4">
                  <div className="text-orange-500">
                    {option.icon}
                  </div>
                  <Title order={3} size="h4" className="ml-3 text-lg font-semibold text-gray-900">
                    {option.title}
                  </Title>
                </div>
                <Text size="sm" c="dimmed">
                  {option.description}
                </Text>
              </Card>
            </Grid.Col>
          ))}
        </Grid>
      </div>

      {/* Get Live Directions */}
      <div className="bg-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Title order={2} className="text-2xl font-bold text-gray-900 mb-4">
              Get Live Directions
            </Title>
            <Text size="lg" c="dimmed" className="mb-8">
              Open in Google Maps for real-time navigation
            </Text>
            <Button
              component="a"
              href="https://www.google.com/maps/dir//Cuddalore,+Tamil+Nadu/@11.7500814,79.7401562,13z"
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              leftSection={<IconExternalLink size={20} />}
              className="bg-orange-500 hover:bg-orange-600"
            >
              Navigate in Google Maps
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CuddaloreDirections;
