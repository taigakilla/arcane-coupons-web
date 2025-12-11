import { Badge, Button, Card, Input, Toast } from '@taigakilla/arcane-ui';

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-12 space-y-12">
      <header className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-arcane-gold">Arcane Coupons</h1>
        <p className="text-slate-400 text-lg">Mystical Discount Management</p>
      </header>

      {/* Showcase Components */}
      <section className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-arcane-gold">Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary">Primary Button</Button>
            <Button variant="secondary">Secondary Button</Button>
            <Button variant="ghost">Ghost Button</Button>
            <Button variant="primary" size="sm">
              Small
            </Button>
            <Button variant="primary" size="lg">
              Large
            </Button>
            <Button glow>Mystical Glow</Button>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-arcane-gold">Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card variant="default">
              <h3 className="font-semibold mb-2">Default Card</h3>
              <p className="text-sm text-slate-400">Standard card with subtle border</p>
            </Card>
            <Card variant="elevated">
              <h3 className="font-semibold mb-2">Elevated Card</h3>
              <p className="text-sm text-slate-400">Card with shadow elevation</p>
            </Card>
            <Card variant="bordered" glow>
              <h3 className="font-semibold mb-2">Bordered Glow</h3>
              <p className="text-sm text-slate-400">Premium card with golden border</p>
            </Card>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-arcane-gold">Inputs</h2>
          <div className="max-w-md space-y-4">
            <Input label="Email" type="email" placeholder="your@email.com" />
            <Input label="Password" type="password" placeholder="Enter password" />
            <Input label="Coupon Code" placeholder="ARCANE2024" error="This coupon has expired" />
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-arcane-gold">Badges</h2>
          <div className="flex flex-wrap gap-3">
            <Badge variant="default">Default</Badge>
            <Badge variant="success">Active</Badge>
            <Badge variant="warning">Expiring Soon</Badge>
            <Badge variant="error">Expired</Badge>
            <Badge variant="info">3 uses left</Badge>
            <Badge variant="success" size="sm">
              Small
            </Badge>
            <Badge variant="info" size="lg">
              Large
            </Badge>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-arcane-gold">Toasts</h2>
          <div className="space-y-4 max-w-md">
            <Toast
              variant="success"
              title="Coupon Applied!"
              description="You saved $10 on your order"
            />
            <Toast
              variant="error"
              title="Invalid Coupon"
              description="This coupon has expired or reached max usage"
            />
            <Toast
              variant="warning"
              title="Expiring Soon"
              description="This coupon will expire in 2 days"
            />
            <Toast
              variant="info"
              title="New Coupon Available"
              description="Check out our latest mystical discounts"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
