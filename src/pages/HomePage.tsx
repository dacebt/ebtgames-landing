import { Box, Flex, Grid, Heading, Link, Text } from '@chakra-ui/react'

const games = [
  {
    name: 'Ninefold',
    description: 'A strategic puzzle challenge built around layered spatial logic.',
    href: 'https://ninefold.epicbadtiming.com',
  },
  {
    name: 'Wordtrace',
    description: 'A fast word-hunting game where pattern recognition wins rounds.',
    href: 'https://wordtrace.epicbadtiming.com',
  },
]

export function HomePage() {
  return (
    <Box minH="100vh" bg="surface.0">
      <Flex
        maxW="960px"
        minH="100vh"
        mx="auto"
        px={{ base: 5, md: 8 }}
        py={{ base: 10, md: 16 }}
        direction="column"
        justify="center"
        gap={{ base: 10, md: 14 }}
      >
        <Flex direction="column" gap={4} maxW="740px">
          <Text textStyle="sm" color="utility" letterSpacing="0.08em" textTransform="uppercase">
            EBT Games
          </Text>
          <Heading size={{ base: '3xl', md: '4xl' }}>
            Focused browser games with clean mechanics and quick replay loops.
          </Heading>
          <Text textStyle="lg" color="text.muted">
            Pick a game below and launch it instantly.
          </Text>
        </Flex>

        <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap={6}>
          {games.map((game) => (
            <Flex
              key={game.name}
              direction="column"
              gap={4}
              bg="surface.2"
              borderWidth="1px"
              borderColor="border.strong"
              borderRadius="lg"
              p={6}
            >
              <Heading size="lg">{game.name}</Heading>
              <Text color="text.muted" flex="1">
                {game.description}
              </Text>
              <Link href={game.href} target="_blank" rel="noopener noreferrer" color="primary" fontWeight="semibold">
                Play {game.name}
              </Link>
            </Flex>
          ))}
        </Grid>
      </Flex>
    </Box>
  )
}
