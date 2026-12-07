//! Starter binary for Advent of Code 2026 Day 1.

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let args = std::env::args().collect::<Vec<_>>();
    let [_, path] = args.as_slice() else {
        eprintln!("Usage: aoc-2026-day-01 <file>");
        std::process::exit(1);
    };

    let input = std::fs::read_to_string(path)?;
    let mut hashtable = std::collections::HashMap::<u64, usize>::new();

    for line in input.lines().map(str::trim).filter(|line| !line.is_empty()) {
        let id = line.parse::<u64>()?;
        *hashtable.entry(id).or_default() += 1;
    }

    if hashtable.len() < 3 {
        eprintln!("Not enough entries were identified to solve the problem.");
        std::process::exit(1);
    }

    let mut sorted: Vec<_> = hashtable.iter().collect();
    sorted.sort_by(|(_, count_a), (_, count_b)| count_b.cmp(count_a));

    let popular_entries = sorted.iter().take(3).map(|(id, _)| *id).product::<u64>();
    println!("The product of the three most popular entries is: {popular_entries}");

    let uncommon_entries = sorted
        .iter()
        .rev()
        .take(3)
        .map(|(id, _)| *id)
        .product::<u64>();

    println!("The product of the three least popular entries is: {uncommon_entries}");
    Ok(())
}
