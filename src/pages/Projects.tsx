import { Title, Text, Card, Image, Badge, Grid } from '@mantine/core';
import { IconSchool, IconShoppingCart, IconHospital } from '@tabler/icons-react';

const Projects = () => {
  const ongoingProjects = [
    {
      id: 'municipal',
      name: 'New Municipal Complex',
      type: 'Government Project',
      image: '/images/projects/municipal.jpg',
      description: 'A state-of-the-art municipal complex featuring modern amenities and sustainable design. Supplying premium grade cement and steel for this prestigious project.',
      completion: 'Dec 2024',
      value: '₹15 Crores',
      status: 'In Progress'
    },
    {
      id: 'residential',
      name: 'Green Valley Residences',
      type: 'Residential Project',
      image: '/images/projects/green.jpg',
      description: 'Premium residential complex with 200+ units. Providing complete steel and cement solutions for this large-scale residential development.',
      completion: 'Mar 2024',
      value: '₹25 Crores',
      status: 'In Progress'
    }
  ];

  const completedProjects = [
    {
      id: 'hospital',
      name: 'City General Hospital',
      type: 'Healthcare Project',
      image: '/images/projects/hospital.jpg',
      description: '300-bed modern hospital facility with specialized medical infrastructure.',
      completion: '2023',
      icon: <IconHospital className="h-8 w-8" />
    },
    {
      id: 'school',
      name: 'Modern Public School',
      type: 'Educational Institution',
      image: '/images/projects/school.jpg',
      description: 'State-of-the-art educational facility with modern amenities and sports complex.',
      completion: '2022',
      icon: <IconSchool className="h-8 w-8" />
    },
    {
      id: 'mall',
      name: 'City Center Mall',
      type: 'Commercial Project',
      image: '/images/projects/city.jpg',
      description: 'Multi-story commercial complex with retail spaces and entertainment zones.',
      completion: '2022',
      icon: <IconShoppingCart className="h-8 w-8" />
    }
  ];

  const projectStats = [
    { number: '50+', label: 'Completed Projects' },
    { number: '₹100Cr+', label: 'Project Value' },
    { number: '10+', label: 'Ongoing Projects' },
    { number: '1000+', label: 'Workers Employed' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <div 
        className="relative bg-cover bg-center py-24 md:py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')`
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
               Our Landmark Projects
             </h1>
             <p className="max-w-xl mx-auto text-xl text-gray-200 mb-8">
               Delivering excellence in construction across Chidambaram and beyond
             </p>
          </div>
        </div>
      </div>

      {/* Project Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Featured Project */}
        <div className="mb-16">
          <Title order={2} className="text-3xl font-extrabold text-gray-900 mb-8">
            Featured Project
          </Title>
          <div className="bg-white rounded-lg shadow-xl overflow-hidden">
            <div className="md:flex">
              <div className="md:flex-shrink-0 md:w-1/2">
                <Image
                  className="h-full w-full object-cover"
                  src="/images/projects/nataraja.jpg"
                  alt="Nataraja Temple Renovation"
                />
              </div>
              <div className="p-8 md:w-1/2">
                <div className="uppercase tracking-wide text-sm text-orange-500 font-semibold">
                  Heritage Restoration
                </div>
                <Title order={3} className="mt-2 text-2xl font-semibold text-gray-900">
                  Nataraja Temple Renovation
                </Title>
                <Text className="mt-4 text-gray-600">
                  Proud suppliers for the restoration of Chidambaram's iconic Nataraja Temple. Our specially formulated heritage cement blend was used to maintain the temple's historical integrity while ensuring structural stability.
                </Text>
                <div className="mt-6">
                  <div className="flex items-center">
                    <span className="text-gray-700 font-medium">Project Value:</span>
                    <span className="ml-2 text-gray-600">₹2.5 Crores</span>
                  </div>
                  <div className="flex items-center mt-2">
                    <span className="text-gray-700 font-medium">Duration:</span>
                    <span className="ml-2 text-gray-600">18 months</span>
                  </div>
                  <div className="flex items-center mt-2">
                    <span className="text-gray-700 font-medium">Status:</span>
                    <Badge color="green" variant="light" className="ml-2">
                      Completed
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ongoing Projects */}
        <div className="mb-16">
          <Title order={2} className="text-3xl font-extrabold text-gray-900 mb-8">
            Ongoing Projects
          </Title>
          <Grid gutter="lg">
            {ongoingProjects.map((project) => (
              <Grid.Col key={project.id} span={{ base: 12, md: 6 }}>
                <Card shadow="sm" padding="lg" radius="md" withBorder>
                  <Card.Section>
                    <Image
                      className="h-48 w-full object-cover"
                      src={project.image}
                      alt={project.name}
                    />
                  </Card.Section>
                  <div className="mt-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <Title order={3} size="h4">{project.name}</Title>
                        <Text size="sm" c="orange" className="mt-1">{project.type}</Text>
                      </div>
                      <Badge color="blue" variant="light">In Progress</Badge>
                    </div>
                    <Text size="sm" c="dimmed" className="mt-4">
                      {project.description}
                    </Text>
                    <div className="mt-4 flex justify-between items-center">
                      <div className="text-sm text-gray-600">
                        Completion: {project.completion}
                      </div>
                      <div className="text-sm font-medium text-orange-500">
                        Value: {project.value}
                      </div>
                    </div>
                  </div>
                </Card>
              </Grid.Col>
            ))}
          </Grid>
        </div>

        {/* Completed Projects */}
        <div>
          <Title order={2} className="text-3xl font-extrabold text-gray-900 mb-8">
            Completed Projects
          </Title>
          <Grid gutter="lg">
            {completedProjects.map((project) => (
              <Grid.Col key={project.id} span={{ base: 12, md: 6, lg: 4 }}>
                <Card shadow="sm" padding="lg" radius="md" withBorder>
                  <Card.Section>
                    <Image
                      className="h-48 w-full object-cover"
                      src={project.image}
                      alt={project.name}
                    />
                  </Card.Section>
                  <div className="mt-4">
                    <div className="flex items-center gap-2 mb-2">
                      {project.icon}
                      <Title order={3} size="h5">{project.name}</Title>
                    </div>
                    <Text size="sm" c="orange" className="mb-2">{project.type}</Text>
                    <Text size="sm" c="dimmed" className="mb-4">
                      {project.description}
                    </Text>
                    <div className="text-sm text-gray-600">
                      Completed: {project.completion}
                    </div>
                  </div>
                </Card>
              </Grid.Col>
            ))}
          </Grid>
        </div>
      </div>

      {/* Project Stats */}
      <div className="bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <Title order={2} className="text-3xl font-extrabold text-gray-900">
              Project Statistics
            </Title>
            <Text className="mt-4 text-xl text-gray-600">Our impact in numbers</Text>
          </div>
          <Grid gutter="lg">
            {projectStats.map((stat, index) => (
              <Grid.Col key={index} span={{ base: 6, md: 3 }}>
                <div className="text-center">
                  <div className="text-4xl font-bold text-orange-500">{stat.number}</div>
                  <div className="mt-2 text-gray-600">{stat.label}</div>
                </div>
              </Grid.Col>
            ))}
          </Grid>
        </div>
      </div>
    </div>
  );
};

export default Projects;
