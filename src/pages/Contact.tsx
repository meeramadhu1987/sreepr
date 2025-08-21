import { Title, Text, Card, Grid, TextInput, Select, Textarea, Button } from '@mantine/core';
import { 
  IconPhone, 
  IconMail, 
  IconMessageCircle, 
  IconMapPin, 
  IconClock,
  IconSend
} from '@tabler/icons-react';

const Contact = () => {
  const quickContactOptions = [
    {
      icon: <IconPhone className="h-6 w-6" />,
      title: 'Call Us',
      description: 'Available Mon-Sat, 9am-6pm',
      contact: '+91 4144 123456',
      link: 'tel:+914144123456'
    },
    {
      icon: <IconMail className="h-6 w-6" />,
      title: 'Email Us',
      description: "We'll respond within 24 hours",
      contact: 'info@sreeprsteels.com',
      link: 'mailto:info@sreeprsteels.com'
    },
    {
      icon: <IconMessageCircle className="h-6 w-6" />,
      title: 'WhatsApp',
      description: 'Quick responses on WhatsApp',
      contact: '+91 4144 123456',
      link: 'https://wa.me/914144123456'
    }
  ];

  const branchOffices = [
    {
      name: 'Cuddalore Branch',
      address: '45 Main Road, Near Bus Stand, Cuddalore - 607001',
      phone: '+91 4142 234567'
    },
    {
      name: 'Panruti Branch',
      address: '78 Market Street, Panruti - 607106',
      phone: '+91 4142 345678'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted');
  };

  return (
    <div>
      {/* Hero Section */}
      <div 
        className="relative bg-cover bg-center py-24 md:py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')`
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
              Get in Touch with Us
            </h1>
            <p className="max-w-xl mx-auto text-xl text-gray-200 mb-8">
              We're here to help with all your construction material needs
            </p>
          </div>
        </div>
      </div>

      {/* Quick Contact Options */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Grid gutter="lg">
          {quickContactOptions.map((option, index) => (
            <Grid.Col key={index} span={{ base: 12, md: 4 }}>
              <Card shadow="md" padding="lg" radius="md" withBorder className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-600 rounded-full mb-4">
                  {option.icon}
                </div>
                <Title order={3} size="h4" className="mb-2">
                  {option.title}
                </Title>
                <Text size="sm" c="dimmed" className="mb-4">
                  {option.description}
                </Text>
                <a 
                  href={option.link} 
                  className="text-orange-600 font-medium hover:text-orange-700"
                  target={option.link.startsWith('http') ? '_blank' : '_self'}
                  rel={option.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  {option.contact}
                </a>
              </Card>
            </Grid.Col>
          ))}
        </Grid>
      </div>

      {/* Contact Form and Office Locations Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Grid gutter="xl">
          {/* Contact Form */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Card shadow="lg" radius="md" withBorder>
              <div className="p-8">
                <Title order={2} className="text-2xl font-bold text-gray-900 mb-6">
                  Send us a Message
                </Title>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <Grid gutter="md">
                    <Grid.Col span={{ base: 12, md: 6 }}>
                      <TextInput
                        label="First Name"
                        placeholder="Enter your first name"
                        required
                        size="md"
                      />
                    </Grid.Col>
                    <Grid.Col span={{ base: 12, md: 6 }}>
                      <TextInput
                        label="Last Name"
                        placeholder="Enter your last name"
                        required
                        size="md"
                      />
                    </Grid.Col>
                  </Grid>
                  
                  <TextInput
                    label="Email"
                    type="email"
                    placeholder="Enter your email"
                    required
                    size="md"
                  />
                  
                  <TextInput
                    label="Phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    required
                    size="md"
                  />
                  
                  <Select
                    label="Subject"
                    placeholder="Select a subject"
                    data={[
                      { value: 'quote', label: 'Get a Quote' },
                      { value: 'support', label: 'Technical Support' },
                      { value: 'bulk', label: 'Bulk Orders' },
                      { value: 'other', label: 'Other' }
                    ]}
                    required
                    size="md"
                  />
                  
                  <Textarea
                    label="Message"
                    placeholder="Enter your message"
                    rows={4}
                    required
                    size="md"
                  />
                  
                  <Button 
                    type="submit" 
                    fullWidth 
                    size="md"
                    leftSection={<IconSend size={16} />}
                    className="bg-orange-500 hover:bg-orange-600"
                  >
                    Send Message
                  </Button>
                </form>
              </div>
            </Card>
          </Grid.Col>

          {/* Office Locations */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Title order={2} className="text-2xl font-bold text-gray-900 mb-6">
              Our Office
            </Title>
            
            {/* Head Office */}
            <Card shadow="md" padding="lg" radius="md" withBorder className="mb-6">
              <Title order={3} size="h4" className="mb-4">
                Head Office - Chidambaram
              </Title>
              <div className="space-y-3">
                <div className="flex items-start">
                  <IconMapPin className="h-6 w-6 text-orange-500 mr-3 mt-0.5" />
                  <Text size="sm" c="dimmed">
                    123 Temple Street, Near Nataraja Temple,<br />
                    Chidambaram - 608001
                  </Text>
                </div>
                <div className="flex items-start">
                  <IconClock className="h-6 w-6 text-orange-500 mr-3 mt-0.5" />
                  <Text size="sm" c="dimmed">
                    Mon-Sat: 9:00 AM - 6:00 PM<br />
                    Sunday: Closed
                  </Text>
                </div>
              </div>
            </Card>

            {/* Branch Offices */}
            <Grid gutter="md">
              {branchOffices.map((branch, index) => (
                <Grid.Col key={index} span={{ base: 12, md: 6 }}>
                  <Card shadow="sm" padding="md" radius="md" withBorder>
                    <Title order={4} size="h5" className="mb-2">
                      {branch.name}
                    </Title>
                    <Text size="sm" c="dimmed" className="mb-2">
                      {branch.address}
                    </Text>
                    <Text size="sm" c="dimmed">
                      Phone: {branch.phone}
                    </Text>
                  </Card>
                </Grid.Col>
              ))}
            </Grid>
          </Grid.Col>
        </Grid>
      </div>
    </div>
  );
};

export default Contact;
