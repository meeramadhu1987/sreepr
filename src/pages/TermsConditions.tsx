import { Title, Text, Card, List } from '@mantine/core';
import { IconPhone, IconMail, IconMapPin } from '@tabler/icons-react';

const TermsConditions = () => {
  const termsSections = [
    {
      title: '1. Acceptance of Terms',
      content: 'By accessing and using the TSK Cement & Steel website and services, you acknowledge that you have read, understood, and agree to be bound by these Terms & Conditions. If you do not agree to these terms, please do not use our website or services.'
    },
    {
      title: '2. Products and Services',
      content: '',
      listItems: [
        '2.1. Product Information: All product descriptions, specifications, and prices are subject to change without notice.',
        '2.2. Quality Standards: Our products meet ISI standards and relevant industry certifications.',
        '2.3. Availability: Product availability is subject to stock and may vary by location.',
        '2.4. Pricing: All prices are in Indian Rupees (INR) and are subject to applicable taxes.'
      ]
    },
    {
      title: '3. Orders and Delivery',
      content: '',
      listItems: [
        '3.1. Order Confirmation: All orders are subject to acceptance and confirmation by TSK Cement & Steel.',
        '3.2. Delivery Terms: Delivery timelines are estimates and may vary based on location and product availability.',
        '3.3. Shipping Charges: Additional charges may apply for delivery based on quantity and location.'
      ]
    },
    {
      title: '4. Payment Terms',
      content: '',
      listItems: [
        '4.1. Payment Methods: We accept various payment methods as specified during the ordering process.',
        '4.2. Price Validity: Quoted prices are valid for the specified duration mentioned in the quotation.',
        '4.3. Credit Terms: Credit facilities, if any, are subject to prior approval and agreement.'
      ]
    },
    {
      title: '5. Warranty and Returns',
      content: '',
      listItems: [
        '5.1. Product Warranty: Products are covered under manufacturer\'s warranty as per industry standards.',
        '5.2. Quality Claims: Any quality-related claims must be reported within 48 hours of delivery.',
        '5.3. Returns: Returns are accepted only for manufacturing defects and must be in original condition.'
      ]
    },
    {
      title: '6. Intellectual Property',
      content: 'All content on this website, including text, graphics, logos, and images, is the property of TSK Cement & Steel and is protected by intellectual property laws.'
    },
    {
      title: '7. Limitation of Liability',
      content: 'TSK Cement & Steel shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from the use of our products or services.'
    },
    {
      title: '8. Governing Law',
      content: 'These terms and conditions are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Chidambaram, Tamil Nadu.'
    }
  ];

  return (
    <div>
      {/* Terms & Conditions Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Title order={1} className="text-3xl font-bold text-gray-900 mb-8">
          Terms & Conditions
        </Title>
        
        <div className="prose prose-orange max-w-none">
          <Text size="lg" c="dimmed" className="mb-6">
            Last updated: January 2024
          </Text>

          <div className="space-y-8">
            {termsSections.map((section, index) => (
              <Card key={index} shadow="sm" padding="lg" radius="md" withBorder>
                <Title order={2} size="h3" className="text-2xl font-semibold text-gray-900 mb-4">
                  {section.title}
                </Title>
                {section.content && (
                  <Text size="md" c="dimmed" className="mb-4">
                    {section.content}
                  </Text>
                )}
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
                9. Contact Information
              </Title>
              <Text size="md" c="dimmed" className="mb-4">
                For any questions regarding these Terms & Conditions, please contact us at:
              </Text>
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2">
                  <IconMail className="h-5 w-5 text-orange-500" />
                  <Text size="md" c="dimmed">
                    Email: legal@sreeprsteels.com
                  </Text>
                </div>
                <div className="flex items-center gap-2">
                  <IconPhone className="h-5 w-5 text-orange-500" />
                  <Text size="md" c="dimmed">
                    Phone: +91 4144 123456
                  </Text>
                </div>
                <div className="flex items-start gap-2">
                  <IconMapPin className="h-5 w-5 text-orange-500 mt-0.5" />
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

export default TermsConditions;
