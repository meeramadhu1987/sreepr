import { Title, Text, Card, List } from '@mantine/core';
import { IconPhone } from '@tabler/icons-react';

const PrivacyPolicy = () => {
  const privacySections = [
    {
      title: 'Introduction',
      content: 'TSK Cement & Steel ("we," "our," or "us") respects your privacy and is committed to protecting your personal data. This privacy policy explains how we collect, use, and safeguard your information when you visit our website, use our services, or interact with us in any way.'
    },
    {
      title: 'Information We Collect',
      content: 'We collect information that you provide directly to us, including:',
      listItems: [
        'Contact information (name, email address, phone number, address)',
        'Business information (company name, role, industry)',
        'Inquiry and communication details',
        'Product preferences and requirements'
      ]
    },
    {
      title: 'How We Use Your Information',
      content: 'We use the collected information for:',
      listItems: [
        'Providing our products and services',
        'Responding to your inquiries and requests',
        'Improving our website and services',
        'Sending relevant updates and communications',
        'Complying with legal obligations'
      ]
    },
    {
      title: 'Information Security',
      content: 'We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure.'
    },
    {
      title: 'Your Rights',
      content: 'You have the right to:',
      listItems: [
        'Access your personal information',
        'Correct inaccurate information',
        'Request deletion of your information',
        'Object to processing of your information',
        'Withdraw consent at any time'
      ]
    }
  ];

  return (
    <div>
      {/* Privacy Policy Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Title order={1} className="text-3xl font-bold text-gray-900 mb-8">
          Privacy Policy
        </Title>
        
        <div className="prose prose-orange max-w-none">
          <Text size="lg" c="dimmed" className="mb-6">
            Last updated: January 2024
          </Text>

          <div className="space-y-8">
            {privacySections.map((section, index) => (
              <Card key={index} shadow="sm" padding="lg" radius="md" withBorder>
                <Title order={2} size="h3" className="text-2xl font-semibold text-gray-900 mb-4">
                  {section.title}
                </Title>
                <Text size="md" c="dimmed" className="mb-4">
                  {section.content}
                </Text>
                {section.listItems && (
                  <List
                    spacing="sm"
                    size="md"
                    icon={
                      <div className="text-orange-500 mt-1">
                        <div className="w-2 h-2 bg-orange-500 rounded-full" />
                      </div>
                    }
                  >
                    {section.listItems.map((item, itemIndex) => (
                      <List.Item key={itemIndex}>
                        <Text size="md" c="dimmed">
                          {item}
                        </Text>
                      </List.Item>
                    ))}
                  </List>
                )}
              </Card>
            ))}

            {/* Contact Section */}
            <Card shadow="sm" padding="lg" radius="md" withBorder>
              <Title order={2} size="h3" className="text-2xl font-semibold text-gray-900 mb-4">
                Contact Us
              </Title>
              <Text size="md" c="dimmed">
                If you have any questions about this Privacy Policy or our practices, please contact us at:
              </Text>
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2">
                  <IconPhone className="h-5 w-5 text-orange-500" />
                  <Text size="md" c="dimmed">
                    Email: privacy@sreeprsteels.com
                  </Text>
                </div>
                <div className="flex items-center gap-2">
                  <IconPhone className="h-5 w-5 text-orange-500" />
                  <Text size="md" c="dimmed">
                    Phone: +91 4144 123456
                  </Text>
                </div>
                <div className="flex items-start gap-2">
                  <IconPhone className="h-5 w-5 text-orange-500 mt-0.5" />
                  <Text size="md" c="dimmed">
                    Address: 123 Temple Street, Near Nataraja Temple, Chidambaram - 608001
                  </Text>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
