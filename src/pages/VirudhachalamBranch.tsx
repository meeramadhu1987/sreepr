import { Title, Text, Card, Grid, Button } from '@mantine/core';
import { IconMapPin, IconPhone, IconClock, IconCar, IconBus, IconTrain, IconNavigation, IconArrowLeft } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

const VirudhachalamBranch = () => {
  const branchInfo = {
    name: 'Virudhachalam Branch',
    address: {
      street: 'TSK Cement & Steel',
      road: '123 Gandhi Road',
      city: 'Virudhachalam - 606001',
      state: 'Tamil Nadu, India'
    },
    contact: {
      phone: '+91 4143 456789',
      email: 'virudhachalam@tskcement.com'
    },
    workingHours: {
      weekdays: 'Monday - Saturday: 9:00 AM - 6:00 PM',
      sunday: 'Sunday: Closed'
    }
  };

  const directions = [
    {
      title: 'By Car',
      description: 'Located on Gandhi Road, easily accessible from Chennai-Trichy Highway. Dedicated parking space available.',
      icon: IconCar
    },
    {
      title: 'By Bus',
      description: 'Take any city bus to Virudhachalam Bus Stand. Our branch is a 7-minute walk from the bus stand.',
      icon: IconBus
    },
    {
      title: 'By Train',
      description: 'Virudhachalam Junction Railway Station is 1.5 km away. Auto-rickshaws and taxis are readily available.',
      icon: IconTrain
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
                 {branchInfo.name}
               </Title>
              <Card shadow="md" padding="lg" radius="md" withBorder>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <IconMapPin className="h-5 w-5 text-orange-500" />
                      <Text size="lg" fw={600} className="text-gray-900">Address</Text>
                    </div>
                    <Text size="md" c="dimmed">
                      {branchInfo.address.street}<br />
                      {branchInfo.address.road}<br />
                      {branchInfo.address.city}<br />
                      {branchInfo.address.state}
                    </Text>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <IconPhone className="h-5 w-5 text-orange-500" />
                      <Text size="lg" fw={600} className="text-gray-900">Contact</Text>
                    </div>
                    <Text size="md" c="dimmed">
                      Phone: {branchInfo.contact.phone}<br />
                      Email: {branchInfo.contact.email}
                    </Text>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <IconClock className="h-5 w-5 text-orange-500" />
                      <Text size="lg" fw={600} className="text-gray-900">Working Hours</Text>
                    </div>
                    <Text size="md" c="dimmed">
                      {branchInfo.workingHours.weekdays}<br />
                      {branchInfo.workingHours.sunday}
                    </Text>
                  </div>
                </div>
              </Card>
            </div>

            {/* Google Maps */}
            <div className="w-full md:w-2/3">
              <Card shadow="lg" padding={0} radius="md" withBorder>
                <div className="relative overflow-hidden w-full" style={{ paddingTop: '75%' }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31256.263654961875!2d79.31419771744385!3d11.82514070000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a54c6d95e7a7c47%3A0x5c0d6612f87a8f6f!2sVirudhachalam%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1647886475721!5m2!1sen!2sin"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute top-0 left-0 bottom-0 right-0 w-full h-full border-0"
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
          {directions.map((direction, index) => {
            const IconComponent = direction.icon;
            return (
              <Grid.Col key={index} span={{ base: 12, md: 4 }}>
                <Card shadow="md" padding="lg" radius="md" withBorder>
                  <div className="flex items-center mb-4">
                    <IconComponent className="h-8 w-8 text-orange-500" />
                    <Text size="lg" fw={600} className="ml-3 text-gray-900">
                      {direction.title}
                    </Text>
                  </div>
                  <Text size="md" c="dimmed">
                    {direction.description}
                  </Text>
                </Card>
              </Grid.Col>
            );
          })}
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
              href="https://www.google.com/maps/dir//Virudhachalam,+Tamil+Nadu/@11.8251407,79.3141977,14z"
              target="_blank"
              rel="noopener noreferrer"
              leftSection={<IconNavigation className="h-5 w-5" />}
              size="lg"
              color="orange"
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

export default VirudhachalamBranch;
