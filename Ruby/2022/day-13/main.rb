#!/usr/bin/env ruby

if ARGV.length != 1
    STDERR.puts "Usage: ./main.rb <filepath>"
    exit
end

def compare_packets(first, second)
    if first.is_a?(Integer) && second.is_a?(Integer)
        if first < second
            return :less
        elsif first == second
            return :equal
        else
            return :greater
        end
    elsif first.is_a?(Integer) && second.is_a?(Array)
        return compare_packets([first], second)
    elsif first.is_a?(Array) && second.is_a?(Integer)
        return compare_packets(first, [second])
    elsif first.is_a?(Array) && second.is_a?(Array)
        for idx in 0..[first.length, second.length].min
            result = compare_packets(first[idx], second[idx])

            if result == :less
                return :less
            elsif result == :greater
                return :greater
            end
        end

        if first.length < second.length
            return :less
        elsif first.length == second.length
            return :equal
        else
            return :greater
        end
    end
end

ordered_pairs = []
packet_lines = File.foreach(ARGV[0]).lazy.reject { |line| line.strip.empty? }

packet_lines.each_slice(2).with_index(1).each do |(first, second), pair_idx|
    next unless second

    if compare_packets(eval(first), eval(second)) == :less
        ordered_pairs.push pair_idx
    end
end

puts "Sum of ordered pair indicies: #{ordered_pairs.sum}"
